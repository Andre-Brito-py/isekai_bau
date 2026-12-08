// ================= OS MORADORES DO VALE (pedido do usuário: "o mesmo nível de cuidado de Auren, no jogo dois") =========
// Bíblia: o vale começou no epílogo da T2 ("quem não tem mais casa chega no bueiro: então a gente constrói lá fora"); os
// primeiros moradores são os EX-PAVIOS cujas lembranças o baú DEVOLVEU (Afonso, Zélia, Osvaldo Candeia, Dona Cotinha,
// Juvenal e a Dita) e gente que veio pela fama. Cada um tem NOME, RETRATO, VOZ, CASA, OFÍCIO com ATIVIDADE ANIMADA
// (varrer, pescar, martelar, acender lampião, lavar, colher, amassar pão, treinar, pastorear, contar história), ROTINA
// por hora, FALAS que mudam com a história (cap. 2 a 5), um PEDIDO com recompensa e reações ao filhote/mordomo/Pilar.
// VIDA: cabras, o cachorro Pirata, passarinhos que voam quando você chega perto, peixes pulando, borboletas, lampiões
// que o Osvaldo acende ao entardecer (depois do pedido dele). À NOITE, o VÔ QUIRINO conta histórias na fogueira (lore).
// SEGREDOS: as histórias do Quirino são lenda de povo (Sopros, as sete guerras, o Almirante): nunca explicam nada.

// ---------- aparência (sprite e retrato gerados) ----------
function pessoa5(D, f, dir, ativ) {
  const k = 'p5' + D.k + (f % 2) + dir + (ativ || ''); if (A3[k]) return A3[k];
  const P = new Pix(16, 26), b = f % 2, mini = D.mini, y0 = mini ? 5 : 0, S = ramp(D.pele), R = ramp(D.roupa), R2 = ramp(D.roupa2 || D.roupa), C = ramp(D.cab);
  const senta = ativ === 'sentado' || ativ === 'costurar' || ativ === 'contar' || ativ === 'colher' || ativ === 'remendar';
  const yy = senta ? 3 : 0;
  // pernas
  if (!senta) { P.rect(5, 20, 2, 6 - (b ? 1 : 0), D.calca || '#3a2a2a'); P.rect(9, 20, 2, 6 - (b ? 0 : 1), D.calca || '#3a2a2a'); }
  else { P.rect(4, 22, 8, 3, D.calca || '#3a2a2a'); }
  // corpo
  if (D.saia) P.poly([[3, 23 + (mini ? 0 : 0)], [5, 11 + y0 + yy], [11, 11 + y0 + yy], [13, 23]], R[2]); else P.rect(4, 11 + y0 + yy, 8, 10 - y0, R[2]);
  if (D.avental) P.rect(5, 14 + y0 + yy, 6, 7, D.avental);
  if (D.colete) { P.rect(4, 11 + y0 + yy, 2, 8, R2[2]); P.rect(10, 11 + y0 + yy, 2, 8, R2[2]); }
  if (D.xale) P.poly([[3, 12 + y0 + yy], [8, 18 + y0 + yy], [13, 12 + y0 + yy]], D.xale);
  // braços
  const bs = (ativ === 'martelar' || ativ === 'treinar' || ativ === 'acender') && (f % 2) ? -3 : 0;
  P.rect(2, 12 + y0 + yy + bs, 2, 6, R[1]); P.p(2, 18 + y0 + yy + bs, D.pele); P.rect(12, 12 + y0 + yy, 2, 6, R[1]); P.p(13, 18 + y0 + yy, D.pele);
  // cabeça
  const hy = 6 + y0 + yy; P.ball(8, hy, 4, 4, S);
  const corte = D.corte || 'curto';
  if (corte !== 'careca') P.rect(4, hy - 4, 8, 3, C[2]);
  if (corte === 'coque') P.ball(8, hy - 5, 2, 2, C);
  if (corte === 'longo' || corte === 'tranca' || corte === 'cachos') { P.rect(3, hy - 3, 2, 7, C[2]); P.rect(11, hy - 3, 2, 7, C[2]); }
  if (corte === 'tranca' && dir !== 'f') P.rect(12, hy + 2, 2, 6, C[1]);
  if (corte === 'cachos') for (let i = 0; i < 4; i++) P.p(4 + i * 2, hy - 5, C[3]);
  if (D.barba) { P.rect(6, hy + 2, 5, D.barba === 'longa' ? 5 : 2, C[3]); }
  if (D.bigode) P.rect(6, hy + 1, 5, 1, D.bigode);
  if (dir === 'f') { P.p(6, hy, '#1a1a1a'); P.p(10, hy, '#1a1a1a'); if (D.oculos) { P.p(5, hy, '#c8c8d0'); P.p(11, hy, '#c8c8d0'); P.p(8, hy, '#c8c8d0'); } }
  else if (dir === 'l') { P.p(5, hy, '#1a1a1a'); P.rect(9, hy - 3, 3, 5, C[2]); }
  else if (dir === 'c') { P.rect(4, hy - 4, 8, 7, C[2]); }
  // chapéus
  const ch = D.chapeu;
  if (ch === 'cozinheiro') { P.rect(5, hy - 8, 6, 4, '#f4f4f0'); P.rect(4, hy - 5, 8, 1, '#e8e8e0'); }
  else if (ch === 'palha') { P.rect(2, hy - 4, 12, 1, '#d8c070'); P.rect(5, hy - 6, 6, 2, '#c8b060'); }
  else if (ch === 'pescador') { P.rect(3, hy - 4, 10, 1, '#5a6a4a'); P.rect(5, hy - 6, 6, 2, '#6a7a5a'); }
  else if (ch === 'couro') { P.rect(2, hy - 4, 12, 1, '#6a4a2a'); P.rect(4, hy - 7, 8, 3, '#7a5a32'); }
  else if (ch === 'lenco') { P.rect(4, hy - 5, 8, 3, D.lenco || '#c84a5a'); P.p(12, hy - 2, D.lenco || '#c84a5a'); }
  else if (ch === 'boina') { P.rect(4, hy - 5, 9, 2, '#3a3a4a'); }
  // ferramentas (na mão direita)
  const fm = D.ferramenta;
  if (fm === 'bengala') P.rect(13, 14 + y0 + yy, 1, 12 - yy, '#7a5a3a');
  if (fm === 'espadaPau' && ativ !== 'treinar') P.rect(14, 10 + y0, 1, 10, '#b08a5a');
  if (fm === 'colher') { P.rect(13, 8 + y0, 1, 9, '#a87a4a'); P.rect(12, 7 + y0, 3, 2, '#c89a6a'); }
  if (fm === 'cajado') P.rect(14, 4 + y0 + yy, 1, 21 - yy, '#8a6a3a');
  return A3[k] = P.outline().canvas();
}
function retrato5(D) {
  return memo3('r5' + D.k, () => {
    const P = new Pix(32, 32), S = ramp(D.pele), R = ramp(D.roupa), C = ramp(D.cab), corte = D.corte || 'curto';
    P.rect(5, 25, 22, 7, R[2]); P.rect(7, 24, 18, 2, R[3]); if (D.avental) P.rect(10, 26, 12, 6, D.avental); if (D.xale) P.poly([[4, 25], [16, 32], [28, 25]], D.xale); if (D.colete) { P.rect(6, 25, 4, 7, ramp(D.roupa2 || D.roupa)[1]); P.rect(22, 25, 4, 7, ramp(D.roupa2 || D.roupa)[1]); }
    if (corte === 'longo' || corte === 'tranca' || corte === 'cachos') { P.rect(6, 8, 4, 16, C[2]); P.rect(22, 8, 4, 16, C[2]); }
    P.ball(16, 15, 8, 9, S, { amb: 0.4 });
    if (corte !== 'careca') P.ball(16, 8, 9, 5, C, { amb: 0.3 });
    if (corte === 'coque') P.ball(16, 2, 4, 3, C);
    if (corte === 'cachos') for (let i = 0; i < 6; i++) P.ball(8 + i * 3, 5 + (i % 2), 2, 2, C);
    if (corte === 'tranca') { P.rect(24, 16, 3, 10, C[1]); P.rect(24, 26, 3, 2, '#c84a5a'); }
    if (D.velho) { P.line(10, 12, 12, 12, S[1]); P.line(20, 12, 22, 12, S[1]); P.p(11, 20, S[1]); P.p(21, 20, S[1]); }
    // olhos com brilho
    P.rect(11, 14, 3, 3, '#ffffff'); P.rect(19, 14, 3, 3, '#ffffff'); P.rect(12, 15, 2, 2, D.olho || '#3a2a1a'); P.rect(20, 15, 2, 2, D.olho || '#3a2a1a'); P.p(12, 15, '#ffffff'); P.p(20, 15, '#ffffff');
    P.line(10, 12, 13, 12 + (D.bravo ? 1 : 0), C[1]); P.line(19, 12 + (D.bravo ? 1 : 0), 22, 12, C[1]);
    if (D.oculos) { P.rect(10, 13, 5, 1, '#a8a8b0'); P.rect(18, 13, 5, 1, '#a8a8b0'); P.rect(10, 17, 5, 1, '#a8a8b0'); P.rect(18, 17, 5, 1, '#a8a8b0'); P.rect(15, 15, 3, 1, '#a8a8b0'); }
    if (!D.velho && !D.barba) { P.p(10, 18, '#e8a0a0'); P.p(22, 18, '#e8a0a0'); }
    if (D.barba) P.ball(16, 22, D.barba === 'longa' ? 7 : 6, D.barba === 'longa' ? 7 : 3, C);
    if (D.bigode) P.rect(12, 20, 8, 2, D.bigode);
    P.rect(14, 21, 4, 1, D.sorriso === false ? '#7a4a3a' : '#9a4a3a'); if (D.sorriso !== false) { P.p(13, 20, '#9a4a3a'); P.p(18, 20, '#9a4a3a'); }
    const ch = D.chapeu;
    if (ch === 'cozinheiro') { P.ball(16, 2, 8, 4, ramp('#f8f8f4')); P.rect(8, 4, 16, 3, '#ececE4'); }
    else if (ch === 'palha') { P.rect(2, 6, 28, 2, '#d8c070'); P.ball(16, 4, 8, 3, ramp('#c8b060')); }
    else if (ch === 'pescador') { P.rect(4, 6, 24, 2, '#5a6a4a'); P.ball(16, 4, 8, 3, ramp('#6a7a5a')); }
    else if (ch === 'couro') { P.rect(2, 6, 28, 2, '#6a4a2a'); P.ball(16, 3, 8, 4, ramp('#7a5a32')); }
    else if (ch === 'lenco') { P.ball(16, 6, 10, 5, ramp(D.lenco || '#c84a5a')); P.rect(24, 8, 4, 3, D.lenco || '#c84a5a'); }
    else if (ch === 'boina') { P.ball(15, 4, 10, 3, ramp('#3a3a4a')); }
    return P.outline().canvas();
  });
}
// ---------- quem mora no vale ----------
const H5 = () => ((hora3() % 1440) + 1440) % 1440 / 60;
const MORADORES3 = [
  { k: 'afonso', nome: 'Seu Afonso', papel: 'cozinheiro', casa: 0, pele: '#e0b890', cab: '#d8d0c8', corte: 'careca', bigode: '#e8e4dc', roupa: '#e8e8e0', avental: '#d8d8d0', chapeu: 'cozinheiro', velho: true, voz: 300,
    rot: h => h < 6 || h >= 22 ? ['cozinha', 'casa'] : h < 11 ? ['cozinha', 'mexer'] : h < 14 ? ['mesa', 'servir'] : h < 18 ? ['horta', 'colher'] : ['fogo', 'mexer'] },
  { k: 'zelia', nome: 'Dona Zélia', papel: 'lavadeira', casa: 1, pele: '#c89070', cab: '#3a2a1a', corte: 'coque', roupa: '#6a8aa8', saia: true, chapeu: 'lenco', lenco: '#c84a5a', voz: 640,
    rot: h => h < 6 || h >= 22 ? ['casa', 'casa'] : h < 12 ? ['rio', 'lavar'] : h < 17 ? ['varal', 'estender'] : ['fogo', 'sentado'] },
  { k: 'osvaldo', nome: 'Seu Osvaldo Candeia', papel: 'acendedor de lampiões', casa: 2, pele: '#d8a878', cab: '#c8c8c8', corte: 'curto', bigode: '#d8d8d8', roupa: '#5a4a6a', roupa2: '#8a6a3a', colete: true, chapeu: 'boina', velho: true, ferramenta: 'cajado', voz: 240,
    rot: h => h < 6 || h >= 23 ? ['casa', 'casa'] : h < 17.5 ? ['praca', 'sentado'] : h < 19.5 && G.flags.lampioes5 ? ['lampioes', 'acender'] : ['fogo', 'sentado'] },
  { k: 'cotinha', nome: 'Dona Cotinha', papel: 'quituteira', casa: 3, pele: '#b8805a', cab: '#9a9a9a', corte: 'coque', roupa: '#8a4a7a', saia: true, avental: '#f0d8e0', oculos: true, velho: true, voz: 720,
    rot: h => h < 6 || h >= 22 ? ['casa', 'casa'] : h < 9 ? ['cozinha', 'mexer'] : h < 18 ? ['banca', 'vender'] : ['fogo', 'sentado'] },
  { k: 'juvenal', nome: 'Juvenal', papel: 'pintor de portas', casa: 4, pele: '#e0b890', cab: '#5a3a1a', corte: 'curto', roupa: '#3a6aa8', calca: '#2a2a3a', chapeu: 'boina', voz: 420,
    rot: h => h < 6 || h >= 22 ? ['casa', 'casa'] : h < 17 ? ['portas', 'pintar'] : ['fogo', 'sentado'] },
  { k: 'dita', nome: 'Dona Dita', papel: 'varredeira', casa: 4, pele: '#e8c0a0', cab: '#7a5a3a', corte: 'coque', roupa: '#5a7a5a', saia: true, avental: '#e8e0c8', voz: 560,
    rot: h => h < 6 || h >= 21 ? ['casa', 'casa'] : h < 12 ? ['praca', 'varrer'] : h < 17 ? ['portas', 'varrer'] : ['fogo', 'sentado'] },
  { k: 'zacarias', nome: 'Mestre Zacarias', papel: 'carpinteiro', casa: 5, pele: '#a8784a', cab: '#5a3a1a', corte: 'curto', barba: 'curta', roupa: '#7a5a3a', roupa2: '#5a3a1a', colete: true, chapeu: 'palha', voz: 200,
    rot: h => h < 6 || h >= 22 ? ['casa', 'casa'] : h < 12 ? ['obra', 'martelar'] : h < 13 ? ['mesa', 'sentado'] : h < 17 ? ['obra', 'martelar'] : ['fogo', 'sentado'] },
  { k: 'fia', nome: 'Dona Fia', papel: 'curandeira', casa: 0, pele: '#7a5030', cab: '#e8e8e8', corte: 'tranca', roupa: '#4a6a3a', xale: '#6a8a4a', velho: true, bravo: true, sorriso: false, voz: 520,
    rot: h => h < 5 || h >= 21 ? ['casa', 'casa'] : h < 11 ? ['horta', 'colher'] : h < 16 ? ['rio', 'colher'] : ['fogo', 'sentado'] },
  { k: 'josue', nome: 'Josué', papel: 'pescador', casa: 1, pele: '#c89070', cab: '#2a1a10', corte: 'curto', roupa: '#4a6a8a', calca: '#3a3a2a', chapeu: 'pescador', voz: 380,
    rot: h => h < 5 || h >= 22 ? ['casa', 'casa'] : h < 11 ? ['ponte', 'pescar'] : h < 15 ? ['rio', 'pescar'] : h < 18 ? ['casaPorta', 'remendar'] : ['fogo', 'sentado'] },
  { k: 'marieta', nome: 'Marieta', papel: 'padeira', casa: 2, pele: '#8a5a3a', cab: '#1a1010', corte: 'cachos', roupa: '#c86a3a', saia: true, avental: '#f0e8d8', voz: 600,
    rot: h => h < 5 || h >= 21 ? ['casa', 'casa'] : h < 10 ? ['cozinha', 'amassar'] : h < 17 ? ['banca', 'vender'] : ['fogo', 'sentado'] },
  { k: 'tonico', nome: 'Tonico', papel: 'o menino da colher de pau', casa: 2, mini: true, pele: '#8a5a3a', cab: '#1a1010', corte: 'cachos', roupa: '#4a6aa8', ferramenta: 'colher', voz: 980,
    rot: h => h < 7 || h >= 21 ? ['casa', 'casa'] : ['qualquer', 'correr'] },
  { k: 'lurdinha', nome: 'Lurdinha', papel: 'quer ser escudeira', casa: 3, mini: true, pele: '#e8c0a0', cab: '#a8602a', corte: 'tranca', roupa: '#8a3a3a', ferramenta: 'espadaPau', voz: 920, cond: () => !!G.flags.c2Fim3,
    rot: h => h < 7 || h >= 21 ? ['casa', 'casa'] : h < 17 ? [vila3().pred.forja ? 'forja' : 'praca', 'treinar'] : ['fogo', 'sentado'] },
  { k: 'quirino', nome: 'Vô Quirino', papel: 'contador de histórias', casa: 5, pele: '#b8805a', cab: '#f0f0f0', corte: 'careca', barba: 'longa', roupa: '#6a5a4a', chapeu: 'palha', velho: true, ferramenta: 'bengala', voz: 180,
    rot: h => h < 7 || h >= 23.5 ? ['casa', 'casa'] : h < 18 ? ['banco', 'sentado'] : ['fogoQ', 'contar'] },
  { k: 'severino', nome: 'Severino', papel: 'pastor de cabras', casa: 5, pele: '#a8784a', cab: '#3a2a1a', corte: 'curto', bigode: '#3a2a1a', roupa: '#8a6a3a', roupa2: '#6a4a2a', colete: true, chapeu: 'couro', ferramenta: 'cajado', voz: 260, cond: () => !!G.flags.c3Fim3,
    rot: h => h < 5 || h >= 21 ? ['casa', 'casa'] : h < 17 ? ['pasto', 'pastorear'] : ['fogo', 'sentado'] }
];
const M3 = Object.fromEntries(MORADORES3.map(D => [D.k, D]));
for (const D of MORADORES3) WHO[D.k] = { name: () => D.nome, portrait: () => retrato5(D), voice: () => sfx(D.voz < 400 ? 'blipLow' : 'blip', D.voz), col: '#f0e8d8' };
// lugares novos
Object.assign(VMLUG, {
  banca: [[23, 18], [21, 18]], portas: [[6, 15], [6, 20], [10, 27], [15, 27], [20, 10], [12, 10]], obra: [[17, 21], [18, 21], [16, 21]], banco: [[20, 14], [24, 17]],
  fogoQ: [[22, 13]], pasto: [[39, 5], [41, 6], [38, 7]], lampioes: [[20, 22], [24, 22], [18, 11], [26, 11], [30, 14], [14, 18], [36, 16]], casaPorta: [[5, 15], [10, 28]]
});
const LAMP5 = [[19, 22], [25, 22], [17, 11], [27, 11], [30, 13], [14, 17], [36, 16]];

// ---------- falas (mudam com a história) ----------
function est5() { return G.flags.c5Fim3 ? 5 : G.flags.c4Fim3 ? 4 : G.flags.c3Fim3 ? 3 : 2; }
const FALA5 = {
  afonso: {
    2: ['Eu assobiava para não esquecer quem eu era. O senhor me devolveu quem eu era. Agora eu assobio por gosto.', 'Sopa de raiz hoje. De novo. O vale ainda não tem outra coisa. Amanhã vai ter, se o senhor trouxer cogumelo.', 'A Dona Zélia diz que eu salgo demais. Eu salgo do jeito que eu lembrava. É bom lembrar de alguma coisa, mesmo que seja sal.'],
    3: ['Em Auren tem pão de baú. Pão com DENTE. Eu fiz um aqui também, para ver. O menino comeu os dentes primeiro.', 'O senhor viu a cara do povo na Rua das Lanternas? Gente com saudade de quem nunca conheceu. Coisa boa e coisa perigosa, as duas.'],
    4: ['Dragão come o quê? Eu perguntei pro filhote. Ele comeu a minha colher. Respondido.', 'O senhor voltou do Norte com neve na tampa e um dragão dentro. Eu fiz sopa quente. É o que eu sei fazer quando o mundo fica grande demais.'],
    5: ['O mordomo me corrigiu o horário do almoço. MEIO-DIA E UM QUARTO. Eu cozinho há quarenta anos "quando fica pronto". Ele chorou quando provou. Eu também.', 'Um PILAR mordido por um baú. Eu vou fazer um bolo com a forma disso. Não sei como. Vou descobrir.']
  },
  zelia: {
    2: ['A água daqui não tem gosto de âmbar. Em Auren tinha. A gente nem sabia.', 'Para que serve um dedal? Pra não furar o dedo. Eu tinha esquecido até disso. O senhor me devolveu o dedal junto.', 'Me traz a sua capa um dia. O senhor não usa capa? Então me traz a da Lume. Ela anda queimando tudo.'],
    3: ['Os lençóis do varal agora têm fila: o pessoal de Auren quer lavar roupa "no rio do baú". Eu cobro um cobre. É o primeiro dinheiro que eu ganho lembrando o meu nome.'],
    4: ['Lavei a roupa do Brann. A roupa do Brann. Precisou de três pedras e da Rita sentada em cima.', 'O filhote dormiu dentro do cesto de roupa limpa. Agora tudo cheira a ' + '{{EL}}' + '. Ninguém reclamou.'],
    5: ['O mordomo dobra lençol melhor do que eu. Eu odeio ele um pouco. Eu chamo ele para tomar café toda tarde.']
  },
  osvaldo: {
    2: ['Na Candeia, a vela da janela era minha. Trinta anos acendendo vela. Depois, Pavio. Depois, nada. — Depois, o senhor. Obrigado nunca chega, mas fica aí.', 'Um vale sem luz de noite é um vale que ainda não confia em ninguém. A gente vai chegar lá.'],
    3: ['Eu vi os lampiões novos de Auren. Bonitos. Ninguém sabe acender direito. Eu sei.', 'Me pergunta o nome da minha mãe. — Ivone. Eu lembro. Toda manhã eu lembro e fico contente de novo.'],
    4: ['Lá no Norte não tem lampião, tem aurora. O senhor me conta como é? Eu nunca vi uma luz que ninguém acendeu.'],
    5: ['Relógio na praça. Lampião na rua. Agora isto aqui é uma VILA, senhor. Vila tem horário de acender. Eu tenho horário. Faz bem.']
  },
  cotinha: {
    2: ['Pastel de vento! Não tem recheio ainda. Tem vento. É o pastel mais honesto do vale.', 'Eu tinha uma banca no Festival de Auren. Maçã do amor, café, pastel. Depois virei Pavio e esqueci a receita. Agora lembro. Só falta a maçã.', 'Psiu. A Rita gosta de café sem açúcar e finge que gosta com. Eu sei tudo de todo mundo. É o meu outro ofício.'],
    3: ['Maçã do amor de novo! Trouxeram maçã de Auren. Para o senhor é de graça. Para o Otávio é o dobro: ele me corrigiu a conta.', 'Dizem em Auren que a Rainha não sai de trás da cortina há duzentos anos. Bobagem. Ninguém vive duzentos anos. ...Não é?'],
    4: ['Fofoca: o Brann tem medo de galinha. Eu vi. Não conta que fui eu.', 'Dragãozinho gosta de pastel de vento. Ele come o vento. Fica com cara de quem ganhou presente.'],
    5: ['O mordomo me pediu a receita da maçã do amor "para registro". Eu dei a receita errada. Vamos ver se ele percebe. — Ele percebeu. Ele me trouxe a certa. Ele SABIA.']
  },
  juvenal: {
    2: ['"Juvenal, larga essa lanterna e vem jantar." Era o que a Dita dizia. Eu larguei a lanterna. Agora eu pinto número nas portas, para ninguém mais se perder de casa.', 'Sete, torto. Eu pinto todo sete torto. É de propósito. É o meu jeito de assinar.'],
    3: ['Pintei um baú na porta do Zacarias. Ele disse que parece um pão. Ele está errado. Parece um pão com dente.'],
    4: ['Um dia eu pinto o filhote. Quando ele parar quieto. Então nunca.'],
    5: ['Pintei os números do relógio da praça. O mordomo mandou refazer o sete. Eu disse que o sete torto é assinatura. Ele disse "pois bem" e me deu um chá. Acho que ganhei.']
  },
  dita: {
    2: ['Eu varria o cais de Velhágua quando era moça, sabia? Depois varri Auren. Agora varro o vale. A vassoura é a mesma. O chão é que melhorou.', 'O Juvenal fala demais. Mas fala em casa. Ano passado ele não falava em lugar nenhum.'],
    3: ['Gente de Auren vem visitar e deixa papel de pão de baú no chão. Eu varro. Eles voltam. Eu varro. É uma relação.'],
    4: ['Neve! O senhor trouxe neve do Norte na tampa e derreteu na MINHA praça. Eu não estou brava. Eu estou varrendo.'],
    5: ['O mordomo também varre. Ele varre DIFERENTE. Nós não nos falamos mais. — Mentira, a gente toma café às quatro.']
  },
  zacarias: {
    2: ['Tábua reta é tábua feliz. O senhor tem cara de quem guarda muita tábua aí dentro. Se sobrar, é minha.', 'Primeiro o muro, depois o telhado, depois a cama. A Rita me ensinou. Eu já sabia. Deixei ela ensinar.'],
    3: ['Construir vila para o baú famoso. Eu digo isso em Auren e as moças me pagam cerveja. Não conta para a minha patroa. Eu não tenho patroa. Ainda.'],
    4: ['O Ninho do filhote vai ser de pedra quente. Eu nunca fiz ninho. Eu fiz berço. É quase a mesma coisa, com mais fogo.'],
    5: ['Torre do relógio, casas, praça. Isto aqui já é vila. Se o senhor quiser cidade, eu quero mais gente que segure martelo.']
  },
  fia: {
    2: ['Não pisa na arruda. — Eu falei NÃO PISA NA ARRUDA.', 'O senhor não tem pulso. Eu já procurei. Mas tem humor ruim de manhã, e isso eu trato com chá.', 'Ferida de mordida de caçador eu curo com mel e paciência. O mel eu tenho.'],
    3: ['A Lume chora quando ninguém está olhando. Não é tristeza. É gente que segura muito. Eu dou chá de camomila para ela. Ela finge que é para a garganta.'],
    4: ['Dragão filhote tem febre de crescimento. Pano frio na testa e não deixa ele comer pedra quente demais. ...Ele come assim mesmo.'],
    5: ['Aquela ampulheta tem pulso. Areia que bate. Eu medi. Ele é mais vivo que muita gente que eu conheço.']
  },
  josue: {
    2: ['Ontem eu peguei um peixe DESTE tamanho. — Tá, deste. — Tá bom, era um sapo.', 'Peixe de riacho não fala, ao contrário do que o senhor deve estar acostumado.'],
    3: ['O pessoal de Auren pergunta se o rio é "o rio do baú". Eu digo que é. Agora eu vendo água a um cobre. É água. Eles levam.'],
    4: ['O filhote pesca melhor que eu. Ele mergulha a cabeça e sai com três. Eu estou pensando em contratar ele.'],
    5: ['Pesquei um relógio no riacho. Juro. O mordomo disse que é de 1203 e que está "levemente atrasado".']
  },
  marieta: {
    2: ['Pão de manhã cedo, quem quiser. O Tonico come metade antes de esfriar. A outra metade ele dá pras galinhas.', 'Eu não era Pavio. Eu vim porque o Tonico viu o baú no cartaz e disse "mãe, a gente mora lá". Criança não pergunta se pode.'],
    3: ['Fiz pão em forma de baú. Vende mais que o pão redondo. O pão redondo ficou triste. Eu como ele.'],
    4: ['O Tonico quer um dragão de aniversário. Eu disse que ele já tem um vizinho dragão. Ele disse que não é a mesma coisa. Não é.'],
    5: ['O mordomo encomendou pão "para o chá das quatro". Agora o vale inteiro para às quatro. Até as galinhas.']
  },
  tonico: {
    2: ['Eu tô treinando pra ser baú quando crescer. Já sei abrir a boca.', 'A galinha preta é minha amiga. As outras não sabem disso.', 'O senhor engole qualquer coisa? Engole uma pedra? Engole a minha colher? NÃO, a minha colher não.'],
    3: ['Em Auren tem boneco do senhor! O meu é melhor. O meu tem dente de verdade. É de cachorro.'],
    4: ['O ' + '{{FIL}}' + ' é MEU melhor amigo agora. A galinha preta entendeu. Ela é madura.', 'Quando eu crescer eu vou ter um dragão também. Ou uma galinha grande.'],
    5: ['O mordomo me ensinou a ver as horas. Agora eu sei que tá na hora de brincar o tempo todo.']
  },
  lurdinha: {
    2: ['Eu vou ser escudeira igual a Rita. Ela disse que primeiro eu tenho que aprender a cair. Eu já caí doze vezes hoje.', 'Minha espada é de pau. A da Rita também era, quando ela era pequena. Ela me contou. Ela vai negar.'],
    3: ['O Tiago me ensinou a segurar escudo. Ele chorou porque lembrou de alguma coisa. Homem chora muito nesse vale.'],
    4: ['Eu quero ir no próximo lugar com dragão. Eu prometo cair direito.'],
    5: ['Um PILAR! O senhor mordeu um PILAR! Quando eu crescer eu vou morder um também. Com escudo.']
  },
  quirino: {
    2: ['Eu conto história. Não peço nada. Senta aí de noite, perto do fogo, que eu conto uma.', 'Tenho noventa e tantos. O tanto eu esqueci. O resto eu lembro de cor.'],
    3: ['A Rainha não envelhece, dizem. Eu envelheci por ela e por mim. Estamos quites.'],
    4: ['Dragão? Eu vi um, quando era menino. Ou sonhei. Na minha idade, os dois contam.'],
    5: ['Tem gente que guarda tempo como você guarda tralha, menino-baú. Eu guardo história. É a mesma coisa, mais leve.']
  },
  severino: {
    3: ['Vim de longe com as cabras. Ouvi falar do vale onde ninguém pergunta de onde a gente veio. É verdade?', 'Cabra come tudo. Igual o senhor. A gente devia fazer uma competição.'],
    4: ['As cabras não gostam do filhote. O filhote ama as cabras. É uma história de amor de um lado só.'],
    5: ['Ensinei o mordomo a ordenhar. Ele usou luvas. Brancas. A cabra respeitou.']
  }
};
function falaMorador5(k) {
  const P = FALA5[k] || {}, F = G.flags, e = est5(), vistos = (F['f5_' + k] = F['f5_' + k] || {});
  let L = []; for (let s = e; s >= 2; s--) { const nov = (P[s] || []).filter((_, i) => !vistos[s + '_' + i]).map((t, i0) => [t, s, (P[s] || []).indexOf(t)]); if (nov.length) { L = nov; break; } }
  if (!L.length) for (let s = 2; s <= e; s++) (P[s] || []).forEach((t, i) => L.push([t, s, i]));
  if (!L.length) return '...';
  const [t, s, i] = L[Math.floor(Math.random() * L.length)]; vistos[s + '_' + i] = 1;
  return t.replace('{{EL}}', ({ brasa: 'fumaça', luz: 'sol', geada: 'neve', faisca: 'tempestade', ambar: 'mel' })[(filhote3() && elF3()) || 'ambar']).replace('{{FIL}}', (filhote3() || {}).nome || 'filhote');
}

// ---------- PEDIDOS (um por morador; recompensa) ----------
const PEDIDO5 = {
  osvaldo: { txt: 'Um vale com lampião é um vale que confia. Me arruma 2 de ferro, que eu faço os postes e acendo todo fim de tarde.', custo: { ferro: 2 }, flag: 'lampioes5', fim: 'Pronto. Toda tarde, às seis, eu passo. Pode me esperar: eu sou pontual. O mordomo vai gostar de mim.', premio: () => 'O vale agora tem LAMPIÕES (o Osvaldo acende ao entardecer).' },
  zacarias: { txt: 'Se o senhor me arruma 5 de madeira, eu faço bancos para a praça e uma bancada de verdade. E fico devendo.', custo: { madeira: 5 }, flag: 'bancada5', fim: 'Tábua reta, tábua feliz. — Toma: o meu cinto de ferramentas velho. Dá sorte para quem constrói coisa.', premio: () => { darEquip3('cintoZacarias'); return 'Cinto do Zacarias (+6 DEF, +1 VEL).'; } },
  fia: { txt: 'Me mostra um Sapo-Bálsamo vivo. Daqueles do Bosque. Eu preciso ver a pele dele para fazer o unguento. Engole um e me traz.', cond: () => (G.criaturas || []).some(c => c.id === 'sapo'), condTxt: 'Precisa de um Sapo-Bálsamo no inventário vivo.', flag: 'unguento5', fim: 'Pele boa. Sapo bom. Pode devolver ele para dentro. — Toma o unguento. E não pisa na arruda.', premio: () => { itens3().frasco = (itens3().frasco || 0) + 3; return '+3 Frascos de Âmbar (unguento da Fia).'; } },
  josue: { txt: 'Minha rede rasgou de vez. 2 de couro e eu faço uma nova. Se o senhor ajudar, eu divido o anzol da sorte.', custo: { couro: 2 }, flag: 'rede5', fim: 'Rede nova! Peixe nenhum escapa. Toma o anzol: ele acha coisa onde ninguém acha.', premio: () => { darEquip3('anzolSorte'); return 'Anzol da Sorte (+4 MAG, +4 RESIST).'; } },
  cotinha: { txt: 'Falta maçã para a maçã do amor, e falta COBRE para comprar maçã. 40 cobres e eu faço uma fornada para o vale inteiro.', cobres: 40, flag: 'maca5', fim: 'Maçã do amor para todo mundo! E a primeira é sua. Come devagar. — Devagar, eu disse. Você engoliu o palito.', premio: () => { G.inspira3 = Math.min(4, (G.inspira3 || 0) + 2); return '+2 Inspiração (o vale inteiro ficou de bom humor).'; } },
  lurdinha: { txt: 'O senhor pede para a Rita me treinar? Ela diz não para mim. Para o senhor ela não diz não.', flag: 'treino5', fim: 'ELA DISSE SIM! Ela disse "amanhã às seis, e se chorar volta para casa". Eu não vou chorar. Eu vou chorar de felicidade, que não conta.', premio: () => { G.flags.lurdinhaRita5 = true; return 'A Lurdinha agora treina com a Rita. (A Rita começa toda luta com +10 de Tensão.)'; } },
  marieta: { txt: 'O Tonico SUMIU! Ele faz isso, eu sei, mas está escurecendo. O senhor procura? Ele se esconde onde tem bicho.', flag: 'tonico5', fim: 'Na palha do NINHO? Com o dragão? — Tonico. Tonico, olha para mim. — Toma, senhor: pão de baú quente. Três. Um é seu, dois é para quando ele sumir de novo.', premio: () => { itens3().frasco = (itens3().frasco || 0) + 1; itens3().tinta = (itens3().tinta || 0) + 1; return '+1 Frasco, +1 Tinta (pão de baú quente).'; }, busca: true }
};
Object.assign(EQ3, {
  cintoZacarias: { nm: 'Cinto do Zacarias', slot: 'roupa', who: ['bau', 'rita', 'tiago', 'lume'], mod: { def: 6, spd: 1 }, fx: [], d: 'Cinto de ferramentas velho do carpinteiro do vale. +6 DEF, +1 VEL.' },
  anzolSorte: { nm: 'Anzol da Sorte', slot: 'reliquia', who: ['bau', 'lume', 'rita', 'tiago'], mod: { mag: 4, mdef: 4 }, fx: [], d: 'Do Josué. "Acha coisa onde ninguém acha." +4 MAG, +4 RESIST.' }
});
{ const _a3L = arena3; arena3 = function (cfg) { const p = _a3L.apply(this, arguments); if (AR && G.flags.lurdinhaRita5) { const r = AR.u.find(u => u.id === 'rita' && u.lado === 'p'); if (r) AR.tensao = Math.min(100, (AR.tensao || 0) + 10); } return p; }; }
async function pedido5(k) {
  const Pd = PEDIDO5[k], F = G.flags; if (!Pd || F[Pd.flag]) return false;
  if (Pd.busca && F.buscaTonico5) { await say('Achou o Tonico? Ele se esconde onde tem bicho...', k); return true; }
  if (!F['ped5_' + k]) { F['ped5_' + k] = 1; await say(Pd.txt, k); }
  const V3 = vila3(), temC = !Pd.custo || Object.entries(Pd.custo).every(([m, n]) => (V3.mat[m] || 0) >= n), comMaca = k === 'cotinha' && !!G.flags.macas5, temCob = !Pd.cobres || comMaca || (G.cobres3 || 0) >= Pd.cobres, ok = (!Pd.cond || Pd.cond()) && temC && temCob;
  const custoTxt = Pd.custo ? custoTxt3(Pd.custo) : Pd.cobres ? (k === 'cotinha' && G.flags.macas5 ? 'as maçãs do Musgo' : Pd.cobres + ' cobres') : Pd.condTxt || '';
  const r = await escolhaD20('* ' + M3[k].nome + ' espera a resposta.' + (custoTxt ? ' (' + custoTxt + ')' : ''), [{ curto: Pd.busca ? 'Procurar' : 'Ajudar', txt: ok ? 'Sim.' : 'Ainda não dá: ' + (Pd.condTxt || 'falta ' + custoTxt) + '.' }, { curto: 'Depois', txt: 'Volto depois.' }], 'n');
  if (r.i !== 0) return true;
  if (Pd.busca) { F.buscaTonico5 = true; await say('[O Tonico. Ele gosta de bicho... e de dragão. Ande pelo vale e procure.]', 'sis'); return true; }
  if (!ok) { await say('Sem pressa. Eu espero. Espera eu sei fazer muito bem, faz tempo que eu sei.', k); return true; }
  if (Pd.custo) for (const [m, n] of Object.entries(Pd.custo)) V3.mat[m] -= n; if (Pd.cobres && !comMaca) G.cobres3 -= Pd.cobres; if (comMaca) G.flags.macas5 = false;
  F[Pd.flag] = true; sfx('item'); await say(Pd.fim, k); const p = Pd.premio(); if (p) await say('[' + p + ']', 'sis');
  if (k === 'osvaldo' || k === 'zacarias') { VMG.sig = ''; }
  salvar3(); return true;
}

// ---------- histórias do Vô Quirino (à noite, na fogueira) ----------
const HIST5 = [
  { k: 'sopros', nm: 'De quando o mundo era fôlego', cond: () => true, L: [
    'Antes de ter chão, tinha fôlego. Uns poucos. Quatro, cinco, ninguém contou direito.', 'Cada fôlego virou uma coisa grande demais para ter nome: o mar, a brasa, o inverno, o vão entre as coisas.', 'E cada coisa dessas ganhou corpo. Corpo de dragão. Porque dragão é o jeito que o mundo tem de ficar em pé sozinho.', 'Dizem que eles não morrem. Trocam de pele. A pele velha vira montanha, vira geleira, vira mar. — Por isso quando passa perto de geleira, menino, tira o chapéu.'] },
  { k: 'guerras', nm: 'As sete guerras que ninguém lembra', cond: () => !!G.flags.c5Amp3, L: [
    'Teve um tempo em que o mundo brigou por sete coisas. Não era ouro. Ouro é para quem não sabe brigar por coisa melhor.', 'Brigaram pelo tempo. Pela voz. Pelo rosto. Pelo nome. Pelo sono. Pelas cinzas dos mortos. E pelo céu.', 'Cada briga dessas durou tanto que, no fim, ninguém lembrava como tinha começado. Aí os que sobraram juntaram as sete coisas...', '...e fecharam cada uma numa caixinha. Ampulheta, sino, espelho, tinteiro, caixa de música, urna, gaiola. E juraram: nunca mais.', 'O seu mordomo é uma delas, não é? — Eu sei, menino. Velho sabe. Cuida bem dele. E nunca, NUNCA, junta as sete.'] },
  { k: 'almirante', nm: 'O homem que sentava na cadeira do mar', cond: () => !!G.flags.c5Almirante3, L: [
    'Havia um homem que sentava na oitava cadeira. O Almirante. Diziam que ele conhecia o mar pelo cheiro.', 'Um dia ele parou de sorrir no Salão. Começou a olhar para a cortina da Rainha comprido demais.', 'Depois ele foi para o mar e não voltou. Trezentos anos. A cadeira ficou com cheiro de sal.', 'Minha avó dizia que ele não sumiu no mar. Dizia que ele foi MANDADO. — Mas vó fala muita coisa, né. Mais lenha, menino.'] },
  { k: 'farol', nm: 'A balada do baú que acendeu o farol', cond: () => true, L: [
    'Era uma vez um baú de três metros...', '— Tá, de um metro. A história é minha, deixa eu exagerar.', '...que subiu o morro de Auren com uma moça de chama na cabeça e uma escudeira de lança, e no topo do morro tinha um farol que comia o nome das pessoas.', 'E o baú disse: "Hoje, não." — E engoliu o escuro. — Daí em diante, quem perdeu o nome achou de volta, e quem não tinha casa veio morar aqui.', 'Olha em volta, menino. A história acabou bem. Por enquanto. É sempre por enquanto.'] }
];
async function quirinoConta5() {
  const L = HIST5.filter(h => h.cond());
  const ops = L.map(h => ({ label: h.nm, right: G.flags['h5_' + h.k] ? 'ouvida' : '', d: G.flags['h5_' + h.k] ? 'Ouvir de novo.' : 'Uma história nova. (Primeira vez: +1 Inspiração)' }));
  const i = await list({ x: -OXW() + Math.max(6, (W - 220) / 2), y: 60, w: 220, title: 'O Vô Quirino conta...', items: ops, desc: n => ops[n] && ops[n].d, descY: 196 });
  if (i < 0) return; const h = L[i];
  cena3(t => { bgVale3(t, 'noite'); fogueira3(t, W / 2, 196, true); }, [{ x: 86, y: 184, img: t => grande5(pessoa5(M3.quirino, Math.floor(t / 30), 'f', 'contar')) }, atorEu(150, 182), atorLume3(176, 180)]); await fadeIn(14);
  for (const s of h.L) await say(s, 'quirino');
  if (!G.flags['h5_' + h.k]) { G.flags['h5_' + h.k] = true; G.inspira3 = Math.min(4, (G.inspira3 || 0) + 1); await say('[+1 Inspiração. ' + (h.k === 'sopros' ? 'Fôlegos que viraram dragões... e trocam de pele. Anotado.' : h.k === 'guerras' ? 'Ele sabe mais do que diz. Velho sempre sabe.' : h.k === 'almirante' ? '"Mandado." Anotado. Em vermelho.' : 'Três metros. Sempre três metros.') + ']', 'sis'); }
  await fadeOut(10);
}

// ---------- ATIVIDADES (o que cada um faz, desenhado por cima do boneco) ----------
function ativ5(n, sx, sy, t) {
  const a = n.ativ; if (!a || n.anda) return;
  const f = Math.floor(t / 10);
  if (a === 'varrer') { const o = Math.sin(t / 6) * 4; bx.strokeStyle = '#8a6a3a'; bx.beginPath(); bx.moveTo(sx + 4, sy - 14); bx.lineTo(sx + 6 + o, sy); bx.stroke(); bx.fillStyle = '#c8b060'; bx.fillRect(Math.round(sx + 4 + o), sy - 2, 5, 2); if (t % 20 === 0) VM.part.push({ x: n.x + 6 + o, y: n.y - 1, vx: o > 0 ? 0.3 : -0.3, vy: -0.1, life: 18, c: 'rgba(200,180,140,0.7)', s: 1 }); }
  else if (a === 'pescar') { bx.strokeStyle = '#6a4a2a'; bx.beginPath(); bx.moveTo(sx + 4, sy - 12); bx.lineTo(sx + 14, sy - 20); bx.stroke(); bx.strokeStyle = 'rgba(230,230,230,0.7)'; const bo = Math.sin(t / 15) * 1.5; bx.beginPath(); bx.moveTo(sx + 14, sy - 20); bx.lineTo(sx + 17, sy + 6 + bo); bx.stroke(); bx.fillStyle = '#e84a4a'; bx.fillRect(sx + 16, Math.round(sy + 5 + bo), 2, 2); if (t % 300 === 0) VM.part.push({ x: n.x + 17, y: n.y + 6, vx: 0, vy: -0.6, life: 14, c: '#a8d8ff', s: 1 }); }
  else if (a === 'martelar') { const up = f % 2; bx.fillStyle = '#5a5a66'; bx.fillRect(sx + 4, sy - (up ? 20 : 13), 4, 3); bx.fillStyle = '#7a5a3a'; bx.fillRect(sx + 5, sy - (up ? 17 : 10), 1, 5); if (!up && t % 20 === 0) { for (let i = 0; i < 3; i++) VM.part.push({ x: n.x + 6, y: n.y - 9, vx: (Math.random() - 0.5), vy: -0.8, life: 10, c: '#ffd070', s: 1 }); } bx.fillStyle = '#a8804a'; bx.fillRect(sx + 2, sy - 3, 12, 3); }
  else if (a === 'acender') { bx.strokeStyle = '#8a6a3a'; bx.beginPath(); bx.moveTo(sx + 4, sy - 12); bx.lineTo(sx + 6, sy - 30); bx.stroke(); bx.fillStyle = t % 8 < 4 ? '#ffd070' : '#ff9a40'; bx.fillRect(sx + 5, sy - 32, 2, 2); }
  else if (a === 'lavar') { if (t % 12 === 0) VM.part.push({ x: n.x + 8 + Math.random() * 4, y: n.y - 2, vx: (Math.random() - 0.5) * 0.6, vy: -0.7, life: 12, c: '#c8e8ff', s: 1 }); bx.fillStyle = '#e8e8f0'; bx.fillRect(sx + 4, sy - 6 + (f % 2), 6, 3); }
  else if (a === 'colher' || a === 'remendar') { if (t % 30 === 0) VM.part.push({ x: n.x + rand(-4, 4), y: n.y - 2, vx: 0, vy: -0.3, life: 16, c: a === 'colher' ? '#6aba4a' : '#e8e0c8', s: 1 }); }
  else if (a === 'costurar') { if (t % 16 < 3) { bx.fillStyle = '#ffffff'; bx.fillRect(sx + 3, sy - 9, 1, 1); } }
  else if (a === 'amassar' || a === 'mexer' || a === 'servir') { bx.fillStyle = '#d8b878'; bx.fillRect(sx - 7, sy - 8 + (f % 2), 5, 3); if (a === 'mexer' && t % 18 === 0) VM.part.push({ x: n.x - 5, y: n.y - 10, vx: 0.1, vy: -0.4, life: 30, c: 'rgba(230,230,230,0.6)', s: 1 }); }
  else if (a === 'vender') { bx.fillStyle = '#8a5a3a'; bx.fillRect(sx - 9, sy - 6, 7, 6); bx.fillStyle = '#e8b060'; bx.fillRect(sx - 8, sy - 8, 2, 2); bx.fillRect(sx - 5, sy - 8, 2, 2); bx.fillStyle = '#e84a4a'; bx.fillRect(sx - 6, sy - 9, 2, 2); }
  else if (a === 'treinar') { const s = Math.sin(t / 5) * 6; bx.strokeStyle = '#b08a5a'; bx.beginPath(); bx.moveTo(sx + 4, sy - 12); bx.lineTo(sx + 4 + s, sy - 22); bx.stroke(); }
  else if (a === 'pintar') { bx.fillStyle = '#8a6a3a'; bx.fillRect(sx + 4, sy - 14 + (f % 2), 1, 6); bx.fillStyle = ['#e84a4a', '#4a8ae8', '#e8c040'][Math.floor(t / 90) % 3]; bx.fillRect(sx + 4, sy - 15 + (f % 2), 2, 2); }
  else if (a === 'contar') { if (t % 120 < 60) { bx.fillStyle = 'rgba(255,250,230,0.9)'; bx.fillRect(sx - 4, sy - 34, 11, 7); bx.fillStyle = '#3a2a1a'; for (let i = 0; i < 3; i++) bx.fillRect(sx - 2 + i * 3, sy - 31, 1, 1); } }
  else if (a === 'pastorear') { }
  // balãozinho de humor de vez em quando
  if (n.bolha && n.bolha.t > 0) { n.bolha.t--; const s = n.bolha.s; bx.fillStyle = 'rgba(255,250,235,0.92)'; bx.fillRect(sx - 3, sy - 34, 8, 8); txt(s, sx - 1, sy - 34, { col: '#5a3a2a' }); }
  else if (Math.random() < 0.0015) n.bolha = { t: 90, s: ['♪', '!', '…', '♥', '?'][Math.floor(Math.random() * 5)] };
}

// ---------- BICHOS e VIDA ----------
function cabraArt(f) { return memo3('cab5' + (f % 2), () => { const P = new Pix(14, 12), b = f % 2; P.ball(7, 6, 5, 3, ramp('#e8e4d8')); P.ball(12, 3 - b, 2, 2, ramp('#e8e4d8')); P.poly([[11, 1 - b], [10, -1 - b], [12, 1 - b]], '#8a7a6a'); P.p(13, 3 - b, '#1a1a1a'); P.rect(3, 9, 1, 3, '#8a7a6a'); P.rect(10, 9, 1, 3, '#8a7a6a'); P.rect(12, 5 - b, 1, 2, '#e8e4d8'); return P.outline().canvas(); }); }
function cachorroArt(f) { return memo3('dog5' + (f % 2), () => { const P = new Pix(14, 11), b = f % 2; P.ball(6, 6, 5, 3, ramp('#8a5a3a')); P.ball(11, 4, 3, 3, ramp('#8a5a3a')); P.rect(9, 1, 2, 3, '#5a3a2a'); P.p(12, 3, '#1a1a1a'); P.p(13, 5, '#1a1a1a'); P.rect(2, 8, 1, 3 - b, '#6a4a2a'); P.rect(9, 8, 1, 2 + b, '#6a4a2a'); P.rect(0, 4 - b, 2, 1, '#8a5a3a'); P.rect(5, 5, 3, 2, '#f0e8d8'); return P.outline().canvas(); }); }
function passaro5(f) { return memo3('pas5' + (f % 2), () => { const P = new Pix(6, 5), b = f % 2; P.rect(1, 2, 4, 2, '#6a5a4a'); P.p(5, 2, '#e8a040'); P.p(4, 1, '#1a1a1a'); if (b) { P.p(1, 1, '#6a5a4a'); P.p(2, 0, '#6a5a4a'); } return P.canvas(); }); }
const VIDA5 = { L: null };
function vida5Iniciar() {
  const L = []; VIDA5.L = L;
  if (G.flags.c3Fim3) for (let i = 0; i < 4; i++) L.push({ k: 'cabra', x: (38 + i) * 16, y: (5 + (i % 2) * 2) * 16, dir: 1, f: 0, esp: 0 });
  L.push({ k: 'cao', x: 20 * 16, y: 20 * 16, dir: 1, f: 0, esp: 0 });
  for (let i = 0; i < 6; i++) L.push({ k: 'passaro', x: (19 + (i % 3)) * 16 + rand(0, 12), y: (19 + Math.floor(i / 3)) * 16, f: 0, voa: 0, vx: 0, vy: 0, esp: 0 });
  for (let i = 0; i < 4; i++) L.push({ k: 'borb', x: (37 + i * 1.5) * 16, y: (19 + i) * 16, f: i * 20 });
}
function vida5(t, cx, cy, desenha) {
  if (!VIDA5.L) vida5Iniciar();
  const dia = !['noite', 'madrugada'].includes(fase3()), ton = VM.npcs && VM.npcs.find(n => n.k === 'tonico' && !n.sumiu);
  for (const a of VIDA5.L) {
    if (!desenha) {
      if (a.k === 'cabra') { if (--a.esp <= 0) { a.esp = 60 + Math.random() * 200; a.tx = (37 + Math.random() * 6) * 16; a.ty = (4 + Math.random() * 4) * 16; } if (a.tx != null) { const dx = a.tx - a.x, dy = a.ty - a.y, d = Math.hypot(dx, dy); if (d > 1) { a.x += dx / d * 0.3; a.y += dy / d * 0.3; a.dir = Math.sign(dx) || a.dir; a.f++; } } }
      else if (a.k === 'cao') { const alvo = ton || { x: 22 * 16, y: 16 * 16 }; const dx = alvo.x - 14 - a.x, dy = alvo.y - a.y, d = Math.hypot(dx, dy); if (d > 20) { a.x += dx / d * 0.95; a.y += dy / d * 0.95; a.dir = Math.sign(dx) || a.dir; a.f++; } }
      else if (a.k === 'passaro') { if (a.voa) { a.x += a.vx; a.y += a.vy; a.vy -= 0.02; a.f++; if (--a.voa <= 0) { a.voa = 0; a.x = (17 + Math.random() * 10) * 16; a.y = (18 + Math.random() * 4) * 16; } } else { if (Math.hypot(VM.px - a.x, VM.py - a.y) < 34) { a.voa = 120; a.vx = (a.x > VM.px ? 1 : -1) * (1 + Math.random()); a.vy = -1.2 - Math.random(); } else if (t % 40 === 0 && Math.random() < 0.3) a.x += (Math.random() - 0.5) * 6; } }
      else if (a.k === 'borb') { a.f++; a.x += Math.sin(a.f / 30) * 0.4; a.y += Math.cos(a.f / 23) * 0.3; }
      continue;
    }
    const sx = Math.round(a.x - cx), sy = Math.round(a.y - cy); if (sx < -20 || sx > W + 20 || sy < -40 || sy > H + 20) continue;
    if (a.k === 'cabra') { const c = cabraArt(Math.floor(a.f / 10)); flipDraw5(c, sx, sy, a.dir < 0); if (Math.random() < 0.001) VM.part.push({ x: a.x, y: a.y - 14, vx: 0, vy: -0.2, life: 40, c: '#ffffff', s: 1 }); }
    else if (a.k === 'cao') { const c = cachorroArt(Math.floor(a.f / 8)); flipDraw5(c, sx, sy, a.dir < 0); }
    else if (a.k === 'passaro') { const c = passaro5(a.voa ? Math.floor(a.f / 3) : 0); flipDraw5(c, sx, sy, a.vx < 0); }
    else if (a.k === 'borb' && dia) { const ab = Math.floor(a.f / 6) % 2; bx.fillStyle = ['#f0e070', '#e8a0d8', '#a0d8f0', '#ffffff'][VIDA5.L.indexOf(a) % 4]; bx.fillRect(sx - (ab ? 2 : 1), sy - 10, ab ? 2 : 1, 2); bx.fillRect(sx + 1, sy - 10, ab ? 2 : 1, 2); }
  }
  // peixe pulando
  if (desenha && t % 240 === 77) { const y = 6 + Math.floor(Math.random() * 20); VM.part.push({ x: vmRio(y) * 16 + 12, y: y * 16 + 8, vx: 0.4, vy: -1.4, life: 22, c: '#b8c8d8', s: 2, g: 0.13 }); }
}
const G2X5 = new WeakMap(); function grande5(c) { if (!c) return c; let g = G2X5.get(c); if (g) return g; g = mk(c.width * 2, c.height * 2); const x = g.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(c, 0, 0, c.width * 2, c.height * 2); G2X5.set(c, g); return g; }
function flipDraw5(c, sx, sy, flip) { if (flip) { bx.save(); bx.translate(sx, 0); bx.scale(-1, 1); bx.drawImage(c, -Math.round(c.width / 2), sy - c.height); bx.restore(); } else bx.drawImage(c, sx - Math.round(c.width / 2), sy - c.height); }
