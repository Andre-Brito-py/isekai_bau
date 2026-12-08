// ================= T3: EQUIPAMENTO E BUILDS (v0.5) =================
// Pedido do usuário: "outras habilidades podem vir com o tempo, como ganhar mais passos por turno... também por itens
// equipáveis (os itens devem ser MUITO importantes, para dar ao jogador a opção de criar diferentes builds)".
// - Os 4 espaços da T2 (arma, roupa, cabeça, amuleto) + um 2º amuleto (RELÍQUIA) na T3.
// - Todos os itens da T2 voltam (herança: o que estava equipado no fim da T2 vem equipado; atributos da herança já
//   contavam o equipamento, então o jogo desconta antes de somar de novo). Os efeitos da T2 viraram efeitos de grade.
// - Itens NOVOS da T3 mexem no que a grade tem de mais valioso: PASSOS, ALCANCE, AÇÃO, travar, Tensão, Vão, captura.
//   Cada um com custo (menos defesa, menos vida, mais lento), para builds de verdade: o baú caçador (captura + domador),
//   o baú dobrador (Vão barato + passos), a Lume artilheira (alcance + PM), a Rita muralha (bloqueio + espinhos)...
// - Progressão com o tempo: PASSO EXTRA por nível (nv 45 e nv 60) além dos itens.
const EQ3 = {
  monoculo: { nm: 'Monóculo do Conde', slot: 'amuleto', who: ['bau', 'lume', 'rita'], mod: { mag: 2, spd: 1 }, fx: [], d: 'Do falecido marido da Dona Hortênsia. +2 MAG, +1 VEL. Tudo fica com cara de documento importante.', t2: true },
  passeGuilda: { nm: 'Passe da Guilda', slot: 'amuleto', who: ['rita'], mod: { atk: 3, spd: 1 }, fx: [], d: 'O passe do Sargento Brás. +3 ATQ, +1 VEL. Nenhum Caçador da Guilda encosta em quem tem um.', t2: true },
  avental: { nm: 'Avental de Padeiro', slot: 'roupa', who: ['bau', 'lume', 'rita'], mod: { def: 3, mdef: 2 }, fx: [], d: 'Do Seu Afonso. +3 DEF, +2 RESIST. Cheira a pão de milho às quatro da manhã.', t2: true },
  dedal: { nm: 'Dedal de Prata', slot: 'amuleto', who: ['bau', 'lume', 'rita'], mod: { def: 2, mdef: 3, mag: 1 }, fx: [], d: 'Da Dona Zélia. +2 DEF, +3 RESIST, +1 MAG. Protege o dedo e, dizem, o coração.', t2: true },
  relogioOsv: { nm: 'Relógio do Osvaldo', slot: 'amuleto', who: ['bau', 'lume', 'rita'], mod: { spd: 3, atk: 1 }, fx: [], d: 'Consertado à mão, nas 3h17 de uma vila parada. +3 VEL, +1 ATQ.', t2: true },
  lanternaZe: { nm: 'Lanterna do Zé', slot: 'amuleto', who: ['lume', 'bau', 'rita'], mod: { mag: 3, mdef: 2 }, fx: [], d: 'A lanterna de mina do Zé Candeeiro, devolvida pela família. +3 MAG, +2 RESIST.', t2: true },
  florMusgo: { nm: 'Flor do Musgo', slot: 'amuleto', who: ['bau', 'lume', 'rita'], mod: { def: 3, mdef: 3, mhp: 12 }, fx: [], d: 'Nasceu da semente do Guarda-Musgo, na estufa da Cidade Alta. +3 DEF, +3 RESIST, +12 PV.', t2: true },
  coleiraSabugo: { nm: 'Coleira do Sabugo', slot: 'amuleto', who: ['rita', 'bau'], mod: { atk: 3, spd: 2 }, fx: [], d: 'O Sabugo deu de presente (mordendo). +3 ATQ, +2 VEL.', t2: true },
  coleteLona: { nm: 'Colete de Lona', slot: 'roupa', who: ['lume'], mod: { def: 3, mdef: 2, mhp: 10 }, fx: [], d: 'Lona de vela de barco, costurada pela Dona Graça. +3 DEF, +2 RESIST, +10 PV.', t2: true },
  lancaSerra: { nm: 'Lança de Aço da Serra', slot: 'arma', who: ['rita'], mod: { atk: 8 }, fx: [], d: 'Aço de Candeia, ponta longa. +8 ATQ. (Perde a Estocada que quebra 3 da Lança do Pedágio.)', t2: true },
  gibao: { nm: 'Gibão de Couro Curtido', slot: 'roupa', who: ['rita'], mod: { def: 5, mdef: 3, mhp: 20 }, fx: [], d: '+5 DEF, +3 RESIST, +20 PV. Cheira a cavalo, mas protege.', t2: true },
  diapasao: { nm: 'Diapasão de Prata', slot: 'arma', who: ['lume'], mod: { mag: 5 }, fx: [], d: 'Afina a luz. +5 MAG. (No lugar do Microfone: perde o Acalanto em Coro.)', t2: true },
  capaFeltro: { nm: 'Capa de Feltro', slot: 'roupa', who: ['lume'], mod: { def: 4, mdef: 4, mhp: 15 }, fx: [], d: '+4 DEF, +4 RESIST, +15 PV. Feltro de chapéu de serra.', t2: true },
  lancaBronze: { nm: 'Lança de Bronze Antigo', slot: 'arma', who: ['rita'], mod: { atk: 12 }, fx: [], d: 'Bronze de sino velho, reforjado. +12 ATQ.', t2: true },
  brigantina: { nm: 'Brigantina de Placas', slot: 'roupa', who: ['rita'], mod: { def: 8, mdef: 5, mhp: 35, spd: -1 }, fx: [], d: '+8 DEF, +5 RESIST, +35 PV. Pesada: -1 VEL.', t2: true },
  liraVidro: { nm: 'Lira de Vidro', slot: 'arma', who: ['lume'], mod: { mag: 9 }, fx: [], d: 'Vidro soprado da Cidade Alta. A luz dela canta. +9 MAG.', t2: true },
  mantoFuligem: { nm: 'Manto de Fuligem Bordado', slot: 'roupa', who: ['lume'], mod: { def: 6, mdef: 7, mhp: 25 }, fx: [], d: 'Preto por fora, dourado por dentro. +6 DEF, +7 RESIST, +25 PV.', t2: true },
  lancaFarol: { nm: 'Lança do Farol', slot: 'arma', who: ['rita'], mod: { atk: 17, spd: 1 }, fx: [], d: 'Forjada com a escama da Rainha. +17 ATQ, +1 VEL.', t2: true },
  couracaCerco: { nm: 'Couraça do Cerco', slot: 'roupa', who: ['rita'], mod: { def: 11, mdef: 8, mhp: 50 }, fx: [], d: 'Palha encantada entre placas de latão. +11 DEF, +8 RESIST, +50 PV.', t2: true },
  batutaLuz: { nm: 'Batuta de Luz', slot: 'arma', who: ['lume'], mod: { mag: 13 }, fx: [], d: 'Com a lente do Faroleiro na ponta. +13 MAG.', t2: true },
  xaleMorro: { nm: 'Xale de Lã do Morro', slot: 'roupa', who: ['lume'], mod: { def: 9, mdef: 10, mhp: 35 }, fx: [], d: 'Lã do Morro e fios da insígnia. +9 DEF, +10 RESIST, +35 PV.', t2: true },
  chapeuPalha: { nm: 'Chapéu de Palha', slot: 'cabeca', who: ['lume', 'rita'], mod: { def: 2, mdef: 1 }, fx: [], d: '+2 DEF, +1 RESIST. Da feira de Velhágua.', t2: true },
  faixa: { nm: 'Faixa de Cabeça', slot: 'cabeca', who: ['lume', 'rita'], mod: { atk: 1, mag: 1, spd: 1 }, fx: [], d: '+1 ATQ, +1 MAG, +1 VEL. Segura o suor e a coragem.', t2: true },
  dente: { nm: 'Dente de Lobo', slot: 'amuleto', who: ['rita', 'bau'], mod: {}, fx: ['critico'], d: 'Crítico (anel certeiro) bate 1,8x em vez de 1,5x.', t2: true },
  brasaFria: { nm: 'Pedra de Brasa Fria', slot: 'amuleto', who: ['lume', 'rita', 'bau'], mod: { mdef: 2 }, fx: ['resQueima'], d: '+2 RESIST. QUEIMADO some no fim da vez.', t2: true },
  trancaFerro: { nm: 'Fechadura de Ferro', slot: 'arma', who: ['bau'], mod: { atk: 3 }, fx: [], d: 'Tranca do baú. +3 ATQ. Faz "clac" quando morde.', t2: true },
  lonaBau: { nm: 'Capa de Lona Encerada', slot: 'roupa', who: ['bau'], mod: { def: 3, mdef: 2 }, fx: [], d: 'Capa do baú. +3 DEF, +2 RESIST. Não molha.', t2: true },
  elmoSerra: { nm: 'Elmo de Ferro da Serra', slot: 'cabeca', who: ['rita'], mod: { def: 4, mhp: 15, spd: -1 }, fx: [], d: '+4 DEF, +15 PV, -1 VEL. Conjunto da Serra.', t2: true },
  arcoPrata: { nm: 'Tiara de Prata', slot: 'cabeca', who: ['lume'], mod: { mag: 3, mdef: 3 }, fx: [], d: '+3 MAG, +3 RESIST. Conjunto do Palco.', t2: true },
  trancaRunas: { nm: 'Fechadura Rúnica', slot: 'arma', who: ['bau'], mod: { mag: 4, mmp: 6 }, fx: [], d: 'Tranca com runas gravadas. +4 MAG, +6 PM.', t2: true },
  trancaDentada: { nm: 'Tranca Dentada', slot: 'arma', who: ['bau'], mod: { atk: 5 }, fx: ['critico'], d: '+5 ATQ; crítico 1,8x.', t2: true },
  couroBau: { nm: 'Capa de Couro Rebitado', slot: 'roupa', who: ['bau'], mod: { def: 5, mdef: 3, mhp: 15 }, fx: [], d: '+5 DEF, +3 RESIST, +15 PV.', t2: true },
  sanguessuga: { nm: 'Broche de Sanguessuga', slot: 'amuleto', who: ['rita', 'bau'], mod: {}, fx: ['vampiro'], d: '12% do dano físico que causa vira vida.', t2: true },
  pedraLua: { nm: 'Pedra-da-Lua', slot: 'amuleto', who: ['lume', 'bau'], mod: { mmp: 4 }, fx: ['regenPM'], d: '+4 PM máximos e +4 PM a cada vez.', t2: true },
  sinoRapido: { nm: 'Sininho de Pressa', slot: 'amuleto', who: ['lume', 'rita', 'bau'], mod: { spd: 1 }, fx: ['primeiro'], d: '+1 VEL; começa a luta quase na vez.', t2: true },
  cardo: { nm: 'Cardo Seco', slot: 'amuleto', who: ['rita', 'bau'], mod: { def: 1 }, fx: ['espinhos'], d: '+1 DEF; devolve 20% do dano recebido a quem bateu.', t2: true },
  cachecol: { nm: 'Cachecol de Lã', slot: 'amuleto', who: ['lume', 'rita', 'bau'], mod: { def: 1 }, fx: ['resFrio'], d: '+1 DEF. FRIO some no fim da vez.', t2: true },
  elmoBronze: { nm: 'Elmo de Bronze', slot: 'cabeca', who: ['rita'], mod: { def: 6, mdef: 4, mhp: 25 }, fx: [], d: '+6 DEF, +4 RESIST, +25 PV. Conjunto de Bronze.', t2: true },
  grinalda: { nm: 'Grinalda de Âmbar', slot: 'cabeca', who: ['lume'], mod: { mag: 5, mdef: 5 }, fx: [], d: '+5 MAG, +5 RESIST. Conjunto de Âmbar.', t2: true },
  trancaAmbar: { nm: 'Fechadura de Âmbar', slot: 'arma', who: ['bau'], mod: { mag: 7, mmp: 10 }, fx: [], d: '+7 MAG, +10 PM. Conjunto do Cofre.', t2: true },
  mandibula: { nm: 'Mandíbula de Bronze', slot: 'arma', who: ['bau'], mod: { atk: 8 }, fx: [], d: '+8 ATQ. Conjunto do Cofre.', t2: true },
  mantaBau: { nm: 'Manta Bordada de Fuligem', slot: 'roupa', who: ['bau'], mod: { def: 7, mdef: 7, mhp: 25 }, fx: [], d: '+7 DEF, +7 RESIST, +25 PV. Conjunto do Cofre.', t2: true },
  medalha: { nm: 'Medalhinha de Promessa', slot: 'amuleto', who: ['lume', 'rita', 'bau'], mod: {}, fx: ['ultimaChance'], d: 'Uma vez por luta, aguenta um golpe mortal com 1 de vida.', t2: true },
  apito: { nm: 'Apito de Briga', slot: 'amuleto', who: ['lume', 'rita', 'bau'], mod: {}, fx: ['tensao'], d: '+3 de Tensão a cada ação.', t2: true },
  elmoFarol: { nm: 'Elmo do Farol', slot: 'cabeca', who: ['rita'], mod: { def: 9, mdef: 6, mhp: 40 }, fx: [], d: '+9 DEF, +6 RESIST, +40 PV. Conjunto do Farol.', t2: true },
  veuEstrelas: { nm: 'Véu de Estrelas', slot: 'cabeca', who: ['lume'], mod: { mag: 8, mdef: 8 }, fx: [], d: '+8 MAG, +8 RESIST. Conjunto da Luz.', t2: true },
  trancaFarol: { nm: 'Tranca do Farol', slot: 'arma', who: ['bau'], mod: { atk: 8, mag: 8, mmp: 8 }, fx: [], d: '+8 ATQ, +8 MAG, +8 PM. A tampa acende quando fecha.', t2: true },
  brocheFesta: { nm: 'Broche de Lata do Festival', slot: 'amuleto', who: ['lume', 'rita'], mod: { atk: 2, mag: 2, spd: 1 }, fx: [], d: 'Um sol de lata, igual ao do palco. Prêmio de 12 fichas. +2 ATQ, +2 MAG, +1 VEL.', t2: true },
  lancaPedagio: { nm: 'Lança do Pedágio', slot: 'arma', who: ['rita'], mod: { atk: 4 }, fx: ['estocada3'], d: 'Troféu do Espantalho. +4 ATQ; a Estocada quebra 3 de escudo. Pesada: -1 VEL.', t2: true },
  escudoTampa: { nm: 'Escudo de Tampa', slot: 'roupa', who: ['rita'], mod: { def: 4, spd: -1 }, fx: ['provoca3'], d: 'Uma tampa de bueiro com alça. +4 DEF; Provocar dura 3 vezes. -1 VEL.', t2: true },
  sapatilha: { nm: 'Sapatilha de Palco', slot: 'amuleto', who: ['lume'], mod: { spd: 2, def: -2 }, fx: ['esquiva'], d: 'Às vezes desvia sozinha de golpes rápidos. +2 VEL, -2 DEF.', t2: true },
  microfone: { nm: 'Microfone de Lata', slot: 'arma', who: ['lume'], mod: { mag: 2 }, fx: ['microfone'], d: 'O Acalanto vira Acalanto em Coro: cura o grupo todo, mas custa o dobro de PM.', t2: true },
  xaleVelas: { nm: 'Xale de Velas', slot: 'roupa', who: ['lume'], mod: { mdef: 3, spd: -1 }, fx: ['vela5'], d: 'Bordado com velinhas. A Vela Protetora dura 5 vezes. +3 DEF mágica, -1 VEL.', t2: true },
  foneRemendado: { nm: 'Fone Remendado', slot: 'amuleto', who: ['lume'], mod: {}, fx: ['fone'], d: 'Com fita isolante. A Lume canta uma música que só os dois conhecem: curas +15%.', t2: true },
  anelPedagio: { nm: 'Anel do Pedágio', slot: 'amuleto', who: ['lume', 'rita'], mod: {}, fx: ['anel'], d: 'AMALDIÇOADO. +30% de dano. Cada ação cobra 5 de Tensão do grupo.', t2: true },
  luvaPescador: { nm: 'Luva de Pescador', slot: 'roupa', who: ['rita'], mod: { atk: 2, def: 2 }, fx: ['agua'], d: 'Do Seu Tobias. +2 ATQ e DEF; leva metade do dano de golpes de água.', t2: true },
  lacre9: { nm: 'Lacre Partido', slot: 'amuleto', who: ['lume', 'rita'], mod: { mhp: 12, mdef: 3 }, fx: [], d: 'O lacre de cera preta das cartas sem remetente, partido ao meio. +12 PV, +3 RES. Pesa mais do que devia.', t2: true },
  // ---------- NOVOS DA T3 (presentes da fama, espólio, forja) ----------
  rodinhas: { nm: 'Rodinhas de Carrinho', slot: 'amuleto', who: ['bau'], mod: { def: -3 }, fx: ['passo'], d: 'Presente do menino do caixote. Pregadas embaixo do baú: +1 PASSO por vez. -3 DEF (o baú balança).' },
  lunetaBardo: { nm: 'Luneta do Bardo', slot: 'cabeca', who: ['lume', 'bau'], mod: { def: -2 }, fx: ['alcance'], d: 'O bardo que canta a sua balada deu a luneta dele. +1 de ALCANCE nos golpes e círculos de longe. -2 DEF.' },
  fitaBenzedeira: { nm: 'Fita da Benzedeira', slot: 'amuleto', who: ['bau', 'lume', 'rita'], mod: { mdef: 2 }, fx: ['resQueima', 'resFrio'], d: 'Uma senhora da fila amarrou no pulso (ou na alça). Imune a QUEIMANDO, LENTO e CONGELADO. +2 RESIST.' },
  grevasCorredora: { nm: 'Grevas de Corredora', slot: 'roupa', who: ['rita'], mod: { def: 2, mhp: -20 }, fx: ['passo'], d: 'Grevas leves de mensageira da Coroa. +1 PASSO. Menos placa: -20 PV.' },
  sapatilhaPonta: { nm: 'Sapatilha de Ponta', slot: 'amuleto', who: ['lume'], mod: { spd: 2, def: -2 }, fx: ['passo'], d: 'Da trupe do Palco. +1 PASSO e +2 VEL. -2 DEF.' },
  penaCorredor: { nm: 'Pena de Corredor', slot: 'cabeca', who: ['bau', 'lume', 'rita'], mod: { mhp: -10 }, fx: ['livre'], d: 'Ninguém TRAVA você: sair de perto de inimigo não custa passo. -10 PV.' },
  escudoCerco: { nm: 'Escudo de Cerco', slot: 'roupa', who: ['rita'], mod: { def: 7, mhp: 30, spd: -2 }, fx: ['bloqueio'], d: 'Muralha portátil. Inimigo que sai de perto da Rita paga 2 passos em vez de 1. +7 DEF, +30 PV, -2 VEL.' },
  mandibulaCacador: { nm: 'Mandíbula de Caçador', slot: 'arma', who: ['bau'], mod: { atk: 9 }, fx: ['captura'], d: 'Feita da corrente de um caçador. ENGOLIR funciona até 55% da vida do alvo. +9 ATQ.' },
  coleiraDomador: { nm: 'Coleira de Domador', slot: 'amuleto', who: ['bau'], mod: {}, fx: ['domador'], d: 'A criatura solta sai 30% mais forte e com +1 passo.' },
  trancaPalimpsesto: { nm: 'Tranca do Palimpsesto', slot: 'arma', who: ['bau'], mod: { mag: 10, mmp: 12 }, fx: ['vaoBarato'], d: 'Uma tranca escrita por cima de si mesma. Magia de VÃO (Dobra, Troca, Puxão, Empurrão, Portal) custa 30% menos PM. +10 MAG, +12 PM.' },
  ampulheta: { nm: 'Ampulheta de Bolso', slot: 'amuleto', who: ['bau', 'lume', 'rita'], mod: { mhp: -40 }, fx: ['folego'], d: 'RARA. +1 de AÇÃO por vez (7). O tempo cobra: -40 PV.' },
  bandeirola: { nm: 'Bandeirola do Fã-Clube', slot: 'amuleto', who: ['bau', 'lume', 'rita'], mod: { atk: 1, mag: 1 }, fx: ['tensaoIni'], d: '"EU VI O BAÚ". Começa a luta com +15 de Tensão. +1 ATQ, +1 MAG.' }
};
const SLOTS3 = ['arma', 'roupa', 'cabeca', 'amuleto', 'reliquia'], NOME_SLOT3 = { arma: 'Arma', roupa: 'Roupa', cabeca: 'Cabeça', amuleto: 'Amuleto', reliquia: 'Relíquia' };
const slotOk3 = (it, s) => it.slot === s || (s === 'reliquia' && it.slot === 'amuleto');
function eq3() {
  if (G.eq3) return G.eq3;
  const H = G.her2 || {}, inv = {}, eq = {};
  for (const [id, E] of Object.entries(H.equip || {})) { eq[id] = {}; for (const [s, k] of Object.entries(E || {})) if (EQ3[k]) { inv[k] = (inv[k] || 0) + 1; eq[id][s === 'amuleto2' ? 'reliquia' : s] = k; } }
  if (!Object.keys(inv).length) { // sem herança de equipamento: o kit do fim da T2
    const kit = { bau: { arma: 'trancaAmbar', roupa: 'mantaBau', amuleto: 'pedraLua' }, lume: { arma: 'batutaLuz', roupa: 'xaleMorro', cabeca: 'veuEstrelas' }, rita: { arma: 'lancaFarol', roupa: 'couracaCerco', cabeca: 'elmoFarol' } };
    for (const [id, E] of Object.entries(kit)) { eq[id] = {}; for (const [s, k] of Object.entries(E)) { inv[k] = (inv[k] || 0) + 1; eq[id][s] = k; } }
  } else if (!G.flags.eqDesc3 && !G.flags.d20Primeiro3) for (const m of G.grupo3 || []) for (const k of Object.values(eq[m.id] || {})) descontar3(m, EQ3[k], -1);
  G.flags = G.flags || {}; G.flags.eqDesc3 = true; // atributos da herança já tinham o equipamento
  G.eq3 = { inv, eq };
  return G.eq3;
}
function descontar3(m, it, s = 1) { const M = { atk: 'atkF', mag: 'atkM', def: 'defF', mdef: 'defM', mhp: 'mhp', mmp: 'mmp', spd: 'vel' }; for (const [k, v] of Object.entries(it.mod || {})) if (M[k]) m[M[k]] = (m[M[k]] || 0) + v * s; }
function darEquip3(k, n = 1) { const E = eq3(); E.inv[k] = (E.inv[k] || 0) + n; }
function equipDe3(id) { return eq3().eq[id] || {}; }
function emUso3(k) { let n = 0; for (const E of Object.values(eq3().eq)) for (const v of Object.values(E)) if (v === k) n++; return n; }
// aplica o equipamento na unidade da luta
{ const _nu = novaUnidade; novaUnidade = function (base, lado, x, y) {
  const u = _nu.apply(this, arguments);
  if (lado !== 'p' || u.invocada || !G.grupo3 || !G.grupo3.find(m => m.id === u.id)) return u;
  const fx = {}; for (const k of Object.values(equipDe3(u.id))) { const it = EQ3[k]; if (!it) continue; descontar3(u, it, 1); for (const f of it.fx || []) fx[f] = (fx[f] || 0) + 1; }
  u.fx = fx; u.hp = u.mhp = Math.max(50, u.mhp); u.mp = u.mmp;
  if (fx.folego) u.apMax = 6 + fx.folego;
  if (fx.domador) u.dom = (u.dom || 10) + 30;
  u.bonusPassos = (fx.passo || 0) + (u.lv >= 45 ? 1 : 0) + (u.lv >= 60 ? 1 : 0);
  return u;
}; }
{ const _pv = prepVez3; prepVez3 = function (u) { _pv.apply(this, arguments); if (u.bonusPassos && !u.st.enraizado) { u.ps += u.bonusPassos; u.psMax = (u.psMax || 0) + u.bonusPassos; } if (u.fx && u.fx.regenPM) u.mp = Math.min(u.mmp || u.mp, u.mp + 8); if (u.fx && u.fx.esquiva && Math.random() < 0.4) u.st.esquiva = 1; if (u.fx && u.fx.anel) tensao3(-5); }; }
{ const _ad = armaDe; armaDe = function (u) { const A = _ad(u); return u.fx && u.fx.alcance && A.max > 1 ? Object.assign({}, A, { max: A.max + 1 }) : A; }; }
{ const _ae = aplicarEst3; aplicarEst3 = function (u, k, dur, base, quiet) { if (u && u.fx && ((u.fx.resQueima && k === 'queimando') || (u.fx.resFrio && (k === 'lento' || k === 'congelado')) || (u.fx.agua && k === 'molhado'))) { if (!quiet) num(u, 'IMUNE', '#e8e0c8'); return false; } return _ae.apply(this, arguments); }; }
{ const _r = resDe3; resDe3 = function (u, t) { let r = _r.apply(this, arguments); if (u.fx && u.fx.agua && t === 'geada') r += 25; return clamp(r, -100, 100); }; }
{ const _c = calc3; calc3 = function (a, d, pow, mag) { let v = _c.apply(this, arguments); if (a.fx && a.fx.anel) v *= 1.3; return Math.max(1, Math.round(v)); }; }
{ const _g = golpe; golpe = async function (a, d, pow, mag = false, longe = false) {
  const hp0 = d.hp; const brk0 = AR._brk || 0; if (a.fx && a.fx.estocada3 && !mag) AR._brk = brk0 + 1;
  await _g.apply(this, arguments); AR._brk = brk0;
  const v = hp0 - d.hp;
  if (v > 0 && a.fx && a.fx.vampiro && !mag) { const h = Math.max(1, Math.round(v * 0.12)); a.hp = Math.min(a.mhp, a.hp + h); num(a, '+' + h, '#8aff9a'); }
  if (v > 0 && d.fx && d.fx.espinhos && !longe && a.hp > 0) { const r = Math.max(1, Math.round(v * 0.2)); a.hp = Math.max(0, a.hp - r); num(a, String(r), '#c8a878', 'ESPINHOS'); }
  if (a.lado === 'p' && a.fx && a.fx.tensao) tensao3(3);
}; }
{ const _d = dano; dano = function (u, v, cor, o = {}) { if (u.fx && u.fx.ultimaChance && !u._uc && u.hp - v <= 0 && u.hp > 1) { u._uc = true; v = u.hp - 1; o.tag = 'MEDALHINHA'; } return _d.call(this, u, v, cor, o); }; }
{ const _t = travados; travados = function (u, x, y) { if (u.fx && u.fx.livre) return 0; let n = _t.apply(this, arguments); for (const o of inimigosDe(u)) if (o.fx && o.fx.bloqueio && corpo3(o, { x, y })) n++; return n; }; }
{ const _ut = usarTec3; usarTec3 = async function (u, k) { const T = TEC3[k], pm0 = T.pm; if (T.vao && u.fx && u.fx.vaoBarato) T.pm = Math.round(pm0 * 0.7); try { return await _ut.apply(this, arguments); } finally { T.pm = pm0; } }; }
{ const _a3 = arena3; arena3 = function (cfg) { const p = _a3.apply(this, arguments); if (AR) { const n = AR.u.filter(u => u.fx && u.fx.tensaoIni).length; AR.tensao = Math.min(100, (AR.tensao || 0) + n * 15); } return p; }; }
// captura até 55% e criatura do domador mais forte
{ const _en = engolir; engolir = async function (u, o) { if (u.fx && u.fx.captura && o.cap && o.hp <= o.mhp * 0.55 && o.hp > o.mhp * 0.4) { const m0 = o.mhp; o.mhp = Math.ceil(o.hp / 0.4) + 1; try { return await _en.apply(this, arguments); } finally { o.mhp = m0; } } return _en.apply(this, arguments); }; }
{ const _so = soltar; soltar = async function (u, x, y) { const n0 = AR.u.length; await _so.apply(this, arguments); const c = AR.u[AR.u.length - 1]; if (AR.u.length > n0 && c.invocada && u.fx && u.fx.domador) { c.mhp = c.hp = Math.round(c.mhp * 1.3); c.atkF = Math.round(c.atkF * 1.3); c.bonusPassos = 1; } }; }

// ---------- a TELA DE EQUIPAMENTO ----------
function linhaMod3(it) { const N = { atk: 'ATQ', mag: 'MAG', def: 'DEF', mdef: 'RES', mhp: 'PV', mmp: 'PM', spd: 'VEL' }; return Object.entries(it.mod || {}).map(([k, v]) => (v > 0 ? '+' : '') + v + ' ' + N[k]).join(' ') + ((it.fx || []).length ? ' · ' + it.fx.map(f => ({ passo: '+1 PASSO', alcance: '+1 ALCANCE', livre: 'sem travar', bloqueio: 'bloqueio', captura: 'captura 55%', domador: 'domador', vaoBarato: 'Vão -30%', folego: '+1 AÇÃO', tensaoIni: '+15 Tensão', critico: 'certeiro x1.8', vampiro: 'vampiro', espinhos: 'espinhos', ultimaChance: 'medalhinha', tensao: 'Tensão por golpe', regenPM: 'PM por vez', resQueima: 'sem fogo', resFrio: 'sem frio', esquiva: 'esquiva', estocada3: 'quebra +1', anel: 'MALDITO' })[f] || f).join(', ') : ''); }
async function telaEquip3() {
  eq3();
  const fundo = { type: 'fundoEq', update() {}, draw() { const O = OXW(); bx.fillStyle = 'rgba(8,6,16,0.94)'; bx.fillRect(-O, 0, W, 240); } }; openWin(fundo);
  try { await telaEquipLoop3(); } finally { closeWin(fundo); }
}
async function telaEquipLoop3() {
  for (;;) {
    const ms = G.grupo3.filter(m => ['bau', 'lume', 'rita', 'tiago'].includes(m.id));
    const i = await list({ x: 20, y: 30, w: 200, title: 'Grupo e equipamento', items: ms.map(m => ({ label: m.nome, right: 'nv ' + m.lv })).concat([{ label: 'Pronto' }]), desc: n => n < ms.length ? resumoEquip3(ms[n]) : 'Voltar.', descY: 170 });
    if (i < 0 || i >= ms.length) return;
    await equiparMembro3(ms[i]);
  }
}
function resumoEquip3(m) { const E = equipDe3(m.id); return SLOTS3.map(s => NOME_SLOT3[s] + ': ' + (E[s] ? EQ3[E[s]].nm : '—')).join(' · '); }
async function equiparMembro3(m) {
  for (;;) {
    const E = equipDe3(m.id);
    const L = SLOTS3.map(s => ({ s, label: NOME_SLOT3[s], right: E[s] ? EQ3[E[s]].nm : '—', d: E[s] ? EQ3[E[s]].d + ' [' + linhaMod3(EQ3[E[s]]) + ']' : 'Vazio.' }));
    const j = await list({ x: 8, y: 30, w: 224, title: m.nome + ' · equipamento', items: L, desc: n => L[n].d, descY: 160 });
    if (j < 0) return;
    const s = L[j].s, inv = eq3().inv;
    const ops = [{ k: null, label: '(tirar)', d: 'Deixa o espaço vazio.' }].concat(Object.keys(inv).filter(k => EQ3[k] && slotOk3(EQ3[k], s) && EQ3[k].who.includes(m.id) && (inv[k] - emUso3(k) > 0 || E[s] === k)).map(k => ({ k, label: EQ3[k].nm + (EQ3[k].t2 ? '' : ' *'), right: 'x' + (inv[k] - emUso3(k) + (E[s] === k ? 1 : 0)), d: EQ3[k].d + ' [' + linhaMod3(EQ3[k]) + ']' + (EQ3[k].t2 ? '' : '  (* novo da T3)') })));
    const q = await list({ x: 8, y: 30, w: 224, maxVis: 8, title: NOME_SLOT3[s], items: ops, desc: n => ops[n].d, descY: 160 });
    if (q < 0) continue;
    eq3().eq[m.id] = eq3().eq[m.id] || {}; if (ops[q].k) eq3().eq[m.id][s] = ops[q].k; else delete eq3().eq[m.id][s]; sfx('equip'); salvar3();
  }
}

{ const _ah = aplicarHer2; aplicarHer2 = function (H) { const r = _ah.apply(this, arguments); G.eq3 = null; eq3(); return r; }; }
