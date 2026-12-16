// ================= T3 v40: OS ARCOS DO OTÁVIO E DA TEREZA =================
// Pedido do usuário: "o Otávio e a Sabre têm mais funções na história? A Sabre só foi relevante no primeiro capítulo; o
// Otávio é cheio de potencial, mas está de lado (e ainda mora numa cabana)". Feito como missões DO VALE (aparecem no
// diário depois do Cap. 7), para quem já passou daquele ponto jogar sem recomeçar.
//
// OTÁVIO — "O OBSERVATÓRIO" (G.flags.ot40: 0..4)
//  1) falar com ele: a tenda alaga na chuva, os cadernos boiando; ele confessa que dorme em tenda porque "quem estuda o
//     vale tem que ficar na beira dele". O baú decide: casa nova. Ele pede uma TORRE, para ver o Vão de cima.
//  2) falar com ele com 30 madeira, 12 pedra, 5 ferro: o vale levanta o OBSERVATÓRIO (a tenda vira torre no mapa, com
//     interior novo: luneta, estantes, mesa de mapas, a mesa de nomes de antes, a cama dele).
//  3) de noite, na luneta: ele vê uma luz se mexendo dentro do Vão, "uma porta que abre por dentro". Vão juntos até a
//     FENDA: luta com o Otávio de aliado automático (ANOTA: revela e marca o mais forte; às vezes acha o ponto fraco).
//  4) depois: ele descobre como LER as fichas pelo baú — o CADERNO DO OTÁVIO: toda luta começa com os inimigos
//     REVELADOS por 2 rodadas. E a frase dele: "você não é uma criatura que eu estudo; você é o meu colega de pesquisa".
// TEREZA — "O CARTAZ" (G.flags.te40: 0..3), se ela ficou no vale (sabreFica3)
//  1) falar com ela: um cavaleiro pregou no portão um cartaz da guilda: PROCURA-SE O BAÚ — e a caçadora "SABRE",
//     traidora do contrato. Assinado: os VIDAL (o antigo bando dela; Dório Vidal, o parceiro de antes). Escolha: "vou
//     junto" / "eu confio em você" (só muda as falas: ela vai de qualquer jeito, o baú vai atrás).
//  2) O ACAMPAMENTO DOS VIDAL: luta com a Tereza de aliada controlável (Lâmina de Caçadora; técnica Laço). Vitória: ela
//     queima o cartaz, conta do nome, e dá a FACA DA TEREZA (amuleto).
//  3) TREINO NO PORTÃO: duelo só do baú contra ela (ela se rende na metade). Vitória: técnica do baú GOLPE DE CAÇADORA.
const nTer40 = () => (typeof nomeSabre10 === 'function' ? nomeSabre10() : 'Sabre');
const temMat40 = c => { const M = vila3().mat || {}; return Object.entries(c).every(([k, v]) => (M[k] || 0) >= v); };
const gastaMat40 = c => { const M = vila3().mat; for (const [k, v] of Object.entries(c)) M[k] = (M[k] || 0) - v; };
const CUSTO_OT40 = { madeira: 30, pedra: 12, ferro: 5 };
const atOta40 = (x, y) => ({ x, y, img: t => otavioArt(Math.floor(t / 24)) });
const atTer40 = (x, y) => ({ x, y, img: t => sabreArt(Math.floor(t / 26), '') });
const chuva40 = t => { bx.fillStyle = 'rgba(20,24,40,0.35)'; bx.fillRect(0, 0, W, H); bx.fillStyle = 'rgba(180,200,230,0.55)'; for (let i = 0; i < 70; i++) { const x = (i * 37 + t * 3) % (W + 20) - 10, y = (i * 53 + t * 9) % H; bx.fillRect(x, y, 1, 5); } };

// ---------- inimigos ----------
Object.assign(INIM3, {
  traca40: { nome: 'Traça Grande do Vão', mhp: 1500, atkF: 90, atkM: 205, defF: 36, defM: 56, vel: 20, ten: 10, des: 22, ps: 5, ia: 'cao', spr: (t, s) => tracaArt7(Math.floor(t / 6), s), xp: 160 },
  guardiao40: { nome: 'O Que Abre Por Dentro', chefe: true, mhp: 13500, atkF: 160, atkM: 250, defF: 62, defM: 70, vel: 14, ten: 60, des: 16, ps: 4, ia: 'cacador', alcance: 3, spr: (t, s) => eco40Art(Math.floor(t / 14), s), xp: 900 },
  cacador40: { nome: 'Caçador dos Vidal', mhp: 1700, atkF: 205, atkM: 30, defF: 52, defM: 38, vel: 14, ten: 18, des: 16, ps: 4, ia: 'cacador', alcance: 4, efeito: ['quebrado', 2, 40], spr: (t, s) => cacadorArt(Math.floor(t / 20), s), xp: 180 },
  mastim40: { nome: 'Mastim dos Vidal', mhp: 1500, atkF: 195, atkM: 40, defF: 48, defM: 42, vel: 17, ten: 14, des: 18, ps: 5, ia: 'cao', spr: (t, s) => mastimArt7(Math.floor(t / 12), s), xp: 150 },
  dorio40: { nome: 'Dório Vidal', chefe: true, mhp: 13000, atkF: 255, atkM: 60, defF: 66, defM: 50, vel: 15, ten: 45, des: 16, ps: 4, ia: 'cacador', alcance: 4, efeito: ['enraizado', 1, 45], spr: (t, s) => brasArt7(Math.floor(t / 22), s), xp: 900 },
  sabre40: { nome: 'Tereza (treino)', chefe: true, mhp: 7000, atkF: 190, atkM: 60, defF: 58, defM: 48, vel: 17, ten: 40, des: 20, ps: 4, ia: 'cacador', alcance: 2, efeito: ['enraizado', 1, 50], spr: (t, s) => sabreArt(Math.floor(t / 26), s), xp: 0 }
});
Object.assign(RES3, { traca40: { vao: 50, luz: -30 }, guardiao40: { vao: 60, luz: -30, fisico: 10 }, cacador40: { vao: 20, luz: -20 }, mastim40: {}, dorio40: { fisico: 20, faisca: -20 }, sabre40: {} });
Object.assign(ESC3, { traca40: 2, guardiao40: 9, cacador40: 3, mastim40: 3, dorio40: 8, sabre40: 6 });
Object.assign(FRAQ_FIS3, { traca40: ['corte'], guardiao40: ['mordida'], cacador40: ['corte'], mastim40: ['corte'], dorio40: ['perfura'], sabre40: ['mordida'] });
Object.assign(XP3, { traca40: 160, guardiao40: 900, cacador40: 180, mastim40: 150, dorio40: 900, sabre40: 0 });
// o que abre por dentro: uma porta em pé, de madeira velha, com uma fresta de luz roxa
function eco40Art(f, s) {
  const k = 'eco40_' + (f % 4) + s; if (T3C[k]) return T3C[k];
  const c = mk(48, 64), x = c.getContext('2d'); const a = [0, 2, 4, 2][f % 4];
  x.fillStyle = '#2a1a2a'; x.fillRect(8, 6, 32, 56); x.fillStyle = '#5a3a2a'; x.fillRect(10, 8, 28, 52); x.fillStyle = '#4a2a1a'; for (let i = 0; i < 4; i++) x.fillRect(10, 12 + i * 12, 28, 2);
  x.fillStyle = '#c8a8ff'; x.fillRect(24 + a, 8, 2 + a, 52); x.fillStyle = 'rgba(200,168,255,0.35)'; x.fillRect(18 + a, 8, 14, 52);
  x.fillStyle = '#e8c860'; x.fillRect(32, 34, 3, 3);
  if (s === 'hit') { x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(255,255,255,0.5)'; x.fillRect(0, 0, 48, 64); }
  return T3C[k] = c;
}
// ---------- aliados ----------
function otavioUnid40() { const bau = (G.grupo3 || []).find(m => m.id === 'bau'), lv = (bau && bau.lv) || 50;
  return novaUnidade({ id: 'ota40', nome: 'Otávio', lv, mhp: 1800 + lv * 20, mmp: 0, atkF: 40, atkM: 60, defF: 40, defM: 70, vel: 12, ten: 10, des: 10, dom: 0, ps: 2, morador7: 'otavio40', papel7: 'estudo',
    spr: t => otavioArt(Math.floor(t / 24)) }, 'p', 0, 0); }
const TER_ESQ40 = new WeakMap();
function terezaSpr40(t, s) { const c = sabreArt(Math.floor(t / 26), s); if (!c) return c; let g = TER_ESQ40.get(c); if (!g) { g = mk(c.width, c.height); g.getContext('2d').drawImage(c, 0, 0); g._esq = true; TER_ESQ40.set(c, g); } return g; }
function terezaUnid40() { const bau = (G.grupo3 || []).find(m => m.id === 'bau'), lv = (bau && bau.lv) || 50;
  return novaUnidade({ id: 'tereza40', nome: nTer40(), lv, mhp: 2600 + lv * 28, mmp: 0, atkF: 150 + lv * 1.4, atkM: 40, defF: 56, defM: 46, vel: 17, ten: 24, des: 20, dom: 0, ps: 4, spr: terezaSpr40 }, 'p', 0, 0); }
ARMA3.tereza40 = { nm: 'Lâmina de Caçadora', min: 1, max: 1, forma: 'unico', pow: 1.1 }; PASSOS3.tereza40 = 4;
TEC3.laco40 = { quem: 'tereza40', nm: 'Laço de Caçadora', ac: 3, pm: 0, rec: 2, alvo: 'ini', alc: [1, 3], d: 'O laço de couro dos tempos de caçadora: x0.9 e ENRAIZADO (1 rodada).',
  run: async (u, o) => { await golpe(u, o, 0.9); if (o.hp > 0) aplicarEst3(o, 'enraizado', 1, 85); falaArena(nTer40() + ': "Fica."'); } };
{ const _td40 = tecsDe3; tecsDe3 = function (u) { let L = _td40.apply(this, arguments);
  if (u && u.id === 'tereza40') return ['laco40'];
  if (u && u.id === 'bau' && (G.flags.te40 || 0) >= 3 && !L.includes('cacadora40')) L = L.concat(['cacadora40']);
  if ((G.flags.te40 || 0) < 3) L = L.filter(k => k !== 'cacadora40');
  return L; }; }
// a vez do Otávio: ele ANOTA
{ const _am40 = acaoMorador7; acaoMorador7 = async function (u) {
  if (!u || u.papel7 !== 'estudo') return _am40.apply(this, arguments);
  AR.cur = { x: u.x, y: u.y }; await wait(10);
  const ini = AR.u.filter(o => o.lado === 'e' && o.hp > 0).sort((a, b) => b.hp - a.hp);
  if (ini.length) { const o = ini[0]; aplicarEst3(o, 'revelado', 9, 100, true); aplicarEst3(o, 'marcado', 2, 100, true);
    if (Math.random() < 0.35) { aplicarEst3(o, 'quebrado', 1, 100, true); falaArena('Otávio: "ALI! A junta da esquerda! Anotado!" (' + o.nome + ': QUEBRADO)'); }
    else falaArena(['Otávio: "' + o.nome + '... anotado. Bate nesse."', 'Otávio: "Eu não sei lutar. Eu sei OLHAR."', 'Otávio: "Fiquei com medo e anotei assim mesmo."'][ri5(0, 2)]); }
  else falaArena('Otávio vira a página.');
  await wait(16); }; }
// as entradas dos aliados (antes da primeira rodada, junto dos extras do Cap. 7)
{ const _nr40 = novaRodada; novaRodada = function () {
  try { if (typeof PEND7 !== 'undefined' && PEND7 && PEND7.ally40 && AR && AR.rodada === 0) { const add = u => { u.x = -9; u.y = -9; u.extra7 = true; AR.u.push(u); };
    if (PEND7.ally40.includes('otavio')) add(otavioUnid40()); if (PEND7.ally40.includes('tereza')) add(terezaUnid40()); } } catch (e) { console.error(e); }
  return _nr40.apply(this, arguments); }; }

// ================= OTÁVIO =================
async function otavio40a() {
  cena3(t => { bgVale3(t, 'noite'); chuva40(t); }, so7([atorEu(96, 176), atOta40(150, 176)])); await fadeIn(14);
  await say('* Chuva de três dias. A tenda do Otávio virou uma bacia. Ele está do lado de fora, de pé na lama, segurando uma pilha de cadernos acima da cabeça como quem salva um bebê.');
  await say('Tá tudo bem! Tá tudo ótimo! A tinta é de nogueira, aguenta água. — A tinta aguenta. O papel não sabia disso.', 'otavio');
  await say('Otávio. Por que você ainda mora numa tenda? O vale tem casa de pedra até para as galinhas.', 'me');
  await say('* Ele fica quieto um pouco. A chuva escorre pelos óculos.');
  await say('Quando eu cheguei, eu era o homem que veio ESTUDAR você. Quem estuda fica na beira. Não mora dentro. — E depois todo mundo foi morando, e eu fui ficando na beira, e fiquei com vergonha de pedir uma porta.', 'otavio');
  await say('Você é o primeiro morador do vale que não fugiu de mim. Você é de dentro desde o primeiro dia.', 'me');
  await say('...Então eu posso pedir uma coisa? — Não uma casa. Uma TORRE. Alta. Com uma luneta. — Eu passei esse tempo todo olhando você de baixo. Eu quero ver o Vão de cima.', 'otavio');
  await say('[Missão: O OBSERVATÓRIO. Material: ' + custoTxt3(CUSTO_OT40) + '. Quando tiver, fale com o Otávio.]', 'sis');
  await fadeOut(12);
}
async function otavio40b() {
  gastaMat40(CUSTO_OT40);
  cena3(t => bgVale3(t, 'manha'), so7([atorEu(90, 176), atOta40(140, 176), atorSp('rita', 186, 174)])); await fadeIn(14);
  await say('* O vale inteiro aparece sem ninguém chamar. O Zacarias traz a planta desenhada num pedaço de tábua. A Rita traz o ferro já dobrado. O Tonico traz uma pedra, só uma, a maior que ele conseguiu carregar.');
  await say('* Em quatro dias, onde era a tenda, sobe uma torre redonda de pedra, com uma cúpula de madeira que gira e uma luneta de latão que o Seu Osvaldo jura que era de um navio.');
  await say('* Na porta, o Juvenal pintou: OBSERVATÓRIO DO OTÁVIO. E embaixo, menor: (e morador).');
  await say('Tem escada. Tem estante. Tem CAMA. — Eu não tinha cama desde... eu não sei desde quando. Eu dormia em cima do caderno de ontem.', 'otavio');
  await say('Vem aqui de noite. Eu quero que a primeira coisa que essa luneta veja seja uma coisa que a gente olha junto.', 'otavio');
  await fadeOut(12);
}
async function otavio40c() {
  cena3(t => { bgVale3(t, 'noite'); bx.fillStyle = 'rgba(10,8,30,0.4)'; bx.fillRect(0, 0, W, H); }, so7([atorEu(110, 176), atOta40(150, 176)])); await fadeIn(14);
  await say('* Lá em cima, no escuro, só a luneta e a respiração do Otávio. Ele aponta para onde o vale termina e o Vão começa.');
  await say('Olha. — Não as estrelas. Ali embaixo. Dentro do Vão. Tem uma luz que se MEXE. Ela não vem de fora. Ela vem de dentro, como se alguém abrisse uma porta do outro lado.', 'otavio');
  await say('[Eu também vejo. — E eu nunca tinha visto. Do chão não dá.]', 'sis');
  await say('Eu passei a vida achando que o Vão era um buraco. E se ele for uma CASA? Com porta, com quarto, com alguém que mora lá? — Eu preciso chegar perto. Uma leitura só. Você vem?', 'otavio');
  const r = await escolhaD20('* O Otávio já está com o caderno debaixo do braço.', [{ curto: 'Ir agora', txt: '"Agora. Antes que a porta feche."' }, { curto: 'Depois', txt: '"Amanhã. Dorme na cama nova primeiro."' }], 'n');
  if (r.i === 1) { await say('Tá. Tá bom. — Eu não vou dormir. Mas eu vou deitar na cama nova e fingir.', 'otavio'); await fadeOut(10); return false; }
  await fadeOut(10);
  cena3(t => (typeof bgAtalhoRota7 === 'function' ? bgAtalhoRota7(t) : bgVale3(t, 'noite')), so7([atorEu(90, 176), atOta40(130, 176), { x: 220, y: 180, img: t => eco40Art(Math.floor(t / 14), '') }])); await fadeIn(12);
  await say('* A Fenda. Um corte no chão do Vão, e no fundo dele, de pé, sem parede nenhuma em volta, uma PORTA. Velha. Com uma fresta de luz roxa.');
  await say('* As traças do Vão giram em volta dela como mariposa em lampião. Quando o baú chega perto, a fresta abre um dedo. Do outro lado, alguma coisa olha.');
  await say('Eu fico atrás. Eu não sei lutar. — Mas eu sei olhar. Deixa eu olhar POR você.', 'otavio');
  await fadeOut(10);
  const res = await lutaVila3({ inimigos: ['traca40', 'traca40', 'guardiao40', 'traca40'], seed: 4001, bioma: 'pedreira', hora: 1 * 60, obrigatoria: false, tensao: 30, bgPerda: t => bgVale3(t, 'noite'), c7: { ondas: [] }, ally40: ['otavio'] });
  if (res !== 'win') { cena3(t => bgVale3(t, 'noite'), so7([atorEu(96, 176), atOta40(140, 176)])); await fadeIn(10); await say('Ela fechou. — Mas eu anotei tudo. A gente volta. Portas que abrem uma vez abrem de novo.', 'otavio'); await fadeOut(10); return false; }
  return true;
}
async function otavio40d() {
  cena3(t => { bgVale3(t, 'manha'); }, so7([atorEu(110, 176), atOta40(150, 176)])); await fadeIn(14);
  await say('* De manhã, no observatório. O Otávio não dormiu. Tem vinte páginas novas espalhadas pelo chão, presas com pedrinhas.');
  await say('A porta fechou quando a coisa caiu. Mas eu vi a ficha dela, por um segundo, pelos seus olhos. — Eu vi PELOS SEUS OLHOS. Quando você avalia, a ficha passa por você. Se eu escrever do jeito certo...', 'otavio');
  await say('* Ele mostra um caderno pequeno, de capa de couro. Na primeira página, com a letra mais caprichada que ele tem: CADERNO DE CAMPO — O BAÚ E O OTÁVIO.');
  await say('Toda vez que você entrar numa luta, eu já vou ter escrito as primeiras linhas de quem está do outro lado. Por um tempo curto. Mas é o tempo de você não errar o primeiro golpe.', 'otavio');
  await say('...Por anos eu escrevi "o baú (?)" no fim da lista das criaturas. — Eu risquei. Você não é uma criatura que eu estudo. Você é o meu colega de pesquisa.', 'otavio');
  await sis19('Aviso', 'Aprendido: O CADERNO DO OTÁVIO. Toda luta começa com os inimigos REVELADOS por 2 rodadas.');
  await say('[...Colega. Ele disse colega. — Eu vou ficar repetindo isso por uns dias. Não liga.]', 'sis');
  await fadeOut(12);
}
// o caderno: inimigos revelados no começo da luta
{ const _a40 = arena3; arena3 = function (cfg) { const p = _a40.apply(this, arguments);
  try { if (AR && (G.flags.ot40 || 0) >= 4) { for (const o of AR.u) if (o.lado === 'e') aplicarEst3(o, 'revelado', 2, 100, true); setTimeout(() => { try { if (AR && !AR.fimFeito) falaArena('Caderno do Otávio: os inimigos já estão anotados (REVELADOS por 2 rodadas).'); } catch (e) { } }, 1200); } } catch (e) { }
  return p; }; }
// o observatório no mapa
{ const _sg40 = vmAssinatura; vmAssinatura = function () { return _sg40.apply(this, arguments) + '|ot' + ((G.flags.ot40 || 0) >= 2 ? 1 : 0); }; }
{ const _vc40 = vmConstruir; vmConstruir = function () { const r = _vc40.apply(this, arguments);
  try { if ((G.flags.ot40 || 0) >= 2) for (const o of VMG.objs) if (o.k === 'tenda') { o.nome = 'Observatório do Otávio'; o.obs40 = true; } } catch (e) { }
  return r; }; }
{ const _va40 = vmArt; vmArt = function (o, noite) {
  if (!o || o.k !== 'tenda' || !o.obs40) return _va40.apply(this, arguments);
  const k = 'vm_obs40' + (noite ? 'n' : ''); if (A3[k]) return A3[k];
  const w = o.w * 16, h = o.h * 16 + 56, c = mk(w, h), x = c.getContext('2d'), Rp = ramp('#8a8478');
  // base quadrada de pedra
  x.fillStyle = Rp[1]; x.fillRect(2, h - 40, w - 4, 40); for (let yy = h - 38; yy < h; yy += 6) for (let xx = 4 + ((yy / 6) % 2) * 4; xx < w - 6; xx += 9) { x.fillStyle = Rp[2]; x.fillRect(xx, yy, 7, 4); }
  x.fillStyle = '#3a2a1a'; x.fillRect(w / 2 - 6, h - 20, 12, 20); x.fillStyle = '#c8a060'; x.fillRect(w / 2 + 3, h - 11, 2, 2);
  // torre redonda
  x.fillStyle = Rp[2]; x.fillRect(w / 2 - 18, h - 82, 36, 44); x.fillStyle = Rp[1]; x.fillRect(w / 2 + 10, h - 82, 8, 44);
  for (let yy = h - 80; yy < h - 40; yy += 7) { x.fillStyle = Rp[3]; x.fillRect(w / 2 - 16, yy, 24, 1); }
  x.fillStyle = noite ? '#ffd870' : '#3a4a6a'; x.fillRect(w / 2 - 4, h - 70, 8, 10);
  // cúpula de madeira + luneta
  x.fillStyle = '#7a4a2a'; x.beginPath(); x.arc(w / 2, h - 82, 20, Math.PI, 0); x.fill(); x.fillStyle = '#5a3a1a'; x.fillRect(w / 2 - 20, h - 83, 40, 3);
  x.fillStyle = '#3a2a1a'; x.fillRect(w / 2 + 2, h - 102, 5, 18);
  x.save(); x.translate(w / 2 + 4, h - 96); x.rotate(-0.6); x.fillStyle = '#c8a040'; x.fillRect(0, -3, 22, 6); x.fillStyle = '#e8d080'; x.fillRect(18, -4, 4, 8); x.restore();
  return A3[k] = c;
}; }
// o interior novo
{ const T0 = INT9.tenda; Object.defineProperty(INT9, 'tenda', { configurable: true, get() { return (G.flags.ot40 || 0) >= 2 ? INT_OBS40 : T0; } }); }
const INT_OBS40 = { nm: 'Observatório do Otávio', w: 13, h: 9, chao: '#8a7a64', parede: '#5a5a6a',
  quem: () => fase3() !== 'madrugada' ? [{ k: 'otavio', x: 6, y: 5 }] : [],
  mapa: ['#############', '#############', '#...........#', '#...........#', '#..,,,,,,,..#', '#..,,,,,,,..#', '#...........#', '#...........#', '######D######'],
  M: [{ x: 5, y: 2, w: 3, h: 1, a: 'telescopio40', nome: 'A luneta', usar: () => luneta40() },
    { x: 1, y: 2, w: 1, h: 4, a: 'estante', nome: 'Estantes', usar: () => say(['* "O Vão: buraco ou casa?" — o caderno mais grosso da estante. A resposta ainda está em branco.', '* Uma pasta: "O BAÚ — fichas, desenhos, sonhos (os meus)". Ele desenha bem. Você fica bonito nos desenhos dele.', '* Um livro da biblioteca de Auren com a devolução atrasada em cinco anos. Ele diz que vai devolver. Ele diz isso desde o Cap. 1.'][ri5(0, 2)]) },
    { x: 11, y: 2, w: 1, h: 4, a: 'estante', nome: 'Estantes', usar: () => say('* Os cadernos do vale: um por morador. O do Tonico é o mais grosso. O do Zacarias tem uma página só: "não gosta de ser estudado".') },
    { x: 9, y: 6, w: 2, h: 1, a: 'mesaLivros', nome: 'Mesa de nomes (batizar)', usar: async () => { if (G.flags.c5Batizar3 && typeof telaBatizar3 === 'function') await telaBatizar3(); else await say('* Papéis com nomes riscados.'); } },
    { x: 2, y: 6, w: 2, h: 1, a: 'mesaMapa', nome: 'Mesa de mapas', usar: () => say('* Um mapa do Vão feito à mão. Onde todos os mapas escrevem "nada", o Otávio escreveu "ainda não sei". ' + ((G.flags.ot40 || 0) >= 4 ? 'E num cantinho, uma porta desenhada a lápis, com um ponto de interrogação gentil.' : '')) },
    { x: 11, y: 7, w: 1, h: 1, a: 'cama', nome: 'A cama do Otávio', usar: () => say('* Uma cama de verdade, com colcha da Dona Cotinha. Em cima do travesseiro, um caderno. Claro.') },
    { x: 1, y: 7, w: 1, h: 1, a: 'vela', nome: 'Vela', usar: () => say('* A mesma vela da tenda, que ele não deixa apagar. Agora ela tem castiçal.') }] };
{ const _ma40 = movelArt9; movelArt9 = function (a, w, h) {
  if (a !== 'telescopio40') return _ma40.apply(this, arguments);
  const c = mk(w * 16, h * 16 + 8), x = c.getContext('2d');
  x.fillStyle = '#4a3a2a'; x.fillRect(w * 8 - 1, 10, 3, h * 16 - 4); x.fillRect(w * 8 - 8, h * 16 + 4, 17, 3);
  x.save(); x.translate(w * 8, 12); x.rotate(-0.5); x.fillStyle = '#c8a040'; x.fillRect(-14, -4, 30, 7); x.fillStyle = '#e8d080'; x.fillRect(12, -5, 5, 9); x.fillStyle = '#7a5a20'; x.fillRect(-14, -1, 30, 1); x.restore();
  return c; }; }
async function luneta40() {
  const F = G.flags, noite = fase3() === 'noite' || fase3() === 'madrugada';
  if (F.ot40 === 2 && noite) { const ok = await otavio40c(); if (ok) { F.ot40 = 4; salvar3(); await otavio40d(); salvar3(); } else salvar3(); return 'saiu'; }
  if (F.ot40 === 2) return say('* De dia a luneta só mostra nuvem e o telhado da cozinha. "De NOITE", diz o Otávio, sem tirar o olho do livro.');
  return say(['* A luneta aponta para o Vão. Lá embaixo, quietinha, a fresta de luz roxa. Ela não se mexe mais. Parece esperar.', '* Pela luneta, a Casa do Baú de cima: alguém deixou a lareira acesa e uma lanterna na janela.', '* O Otávio marcou na lente, com tinta, a posição de uma estrela. "A dela", ele diz, e não explica de quem.'][ri5(0, 2)]);
}

// ================= TEREZA =================
async function tereza40a() {
  cena3(t => bgVale3(t, 'tarde'), so7([atorEu(90, 176), atTer40(150, 176)])); await fadeIn(14);
  await say('* No portão, pregado com uma faca, um cartaz. O cavaleiro que pregou já está longe, levantando poeira na estrada.');
  await say('* PROCURA-SE: O BAÚ DO VÃO. VIVO, POR FAVOR. — E logo abaixo, em letra menor e mais raivosa: E A CAÇADORA "SABRE", TRAIDORA DO CONTRATO. Assinado: OS VIDAL.');
  await say('...Os Vidal. — Eu caçava com eles. Dez anos. O Dório Vidal me ensinou a segurar a faca. Eu ensinei ele a não segurar com raiva. Ele não aprendeu.', 'sabre');
  await say('Eles acamparam no Bosque Velho. Vieram atrás do contrato que eu rasguei quando fiquei aqui. — É meu passado. Eu resolvo.', 'sabre');
  const r = await escolhaD20('* Ela já está apertando a fivela da bainha.', [{ curto: 'Vou junto', txt: '"Passado de quem mora no vale é problema do vale."' }, { curto: 'Eu confio', txt: '"Vai. Eu confio em você. ...E vou atrás, de longe."' }], 'n');
  G.flags.te40Esc = r.i;
  await say(r.i === 0 ? 'Problema do vale. — ...Ninguém nunca me disse isso. Tá. Junto. Mas o Dório é meu.' : 'De longe. Sei. Baú de oitenta quilos andando de longe no mato. — ...Obrigada por fingir que eu consigo sozinha.', 'sabre');
  await fadeOut(12);
  cena3(t => bgVale3(t, 'noite'), so7([atorEu(80, 176), atTer40(120, 176), { x: 220, y: 176, img: t => brasArt7(Math.floor(t / 22), '') }])); await fadeIn(12);
  await say('* O acampamento dos Vidal. Fogueira baixa, cachorros de dobra amarrados, e no meio, sentado numa sela, um homem largo com a mesma cicatriz no queixo que a Tereza tem na mão.');
  await say('Sabre. — Ou como é que te chamam agora, aqui no vale das galinhas?', 'n');
  await say('Tereza. — Sempre foi Tereza, Dório. Você só nunca perguntou.', 'sabre');
  await fadeOut(10);
  const res = await lutaVila3({ inimigos: ['cacador40', 'mastim40', 'dorio40', 'cacador40', 'mastim40'], seed: 4002, bioma: 'clareira', hora: 22 * 60, obrigatoria: false, tensao: 30, bgPerda: t => bgVale3(t, 'noite'), c7: { ondas: [] }, ally40: ['tereza'] });
  if (res !== 'win') { cena3(t => bgVale3(t, 'noite'), so7([atorEu(96, 176), atTer40(140, 176)])); await fadeIn(10); await say('Recua. — Eles não vão embora. Nem eu. A gente volta amanhã. (Fale com ela de novo.)', 'sabre'); await fadeOut(10); return false; }
  return true;
}
async function tereza40b() {
  cena3(t => { bgVale3(t, 'noite'); luz3(150, 168, 40, '#ffa040', 0.5); }, so7([atorEu(96, 176), atTer40(150, 176)])); await fadeIn(14);
  await say('* O Dório Vidal vai embora a pé, com os homens dele, sem os cachorros (os cachorros ficaram; o Tonico já deu nome a todos).');
  await say('* A Tereza joga o cartaz na fogueira. Fica olhando o papel enrolar.');
  await say('"Sabre" era o nome do cartaz. Quem paga caçador não paga Tereza: paga a lâmina. — Hoje foi a primeira vez em vinte anos que eu lutei sem ninguém me pagar.', 'sabre');
  await say('E foi bom. Foi... leve. — Toma. A faca que eu usava antes da lâmina. Antes de virar nome de cartaz. Ela é da Tereza. Agora é sua também.', 'sabre');
  darEquip3('faca40'); sfx('item');
  await sis19('Item', 'Recebido: A FACA DA TEREZA (amuleto). +20 ATQ, +2 VEL, crítico mais forte... e uma pessoa a mais que fica.');
  await fadeOut(12);
}
EQ3.faca40 = { nm: 'A Faca da Tereza', slot: 'amuleto', who: ['bau', 'rita', 'tiago', 'lume'], mod: { atk: 20, spd: 2 }, fx: ['critico'], d: 'A faca de antes da lâmina. Cabo enrolado em couro velho. +20 ATQ, +2 VEL; crítico 1,8x.' };
async function tereza40c() {
  cena3(t => bgVale3(t, 'manha'), so7([atorEu(96, 176), atTer40(150, 176)])); await fadeIn(14);
  await say('Me ensina. — Você caça há vinte anos. Eu mordo há dois.', 'me');
  await say('Morder você sabe. Você não sabe ESPERAR. Caçador bom erra o primeiro golpe de propósito, para o bicho mostrar para onde foge. — Vem. Sem grupo. Só você e eu. Eu paro quando você aprender.', 'sabre');
  await fadeOut(10);
  const ps = ['bau'].map(k => G.grupo3.find(m => m.id === k)).filter(Boolean);
  const res = await lutaVila3({ inimigos: ['sabre40'], seed: 4003, bioma: 'clareira', hora: 9 * 60, obrigatoria: false, tensao: 20, bgPerda: t => bgVale3(t, 'manha'), party: ps, rende: { sabre40: 0.5 } });
  cena3(t => bgVale3(t, 'manha'), so7([atorEu(96, 176), atTer40(150, 176)])); await fadeIn(10);
  if (res !== 'win') { await say('Pressa. Muita pressa. — De novo amanhã. (Fale com ela de novo.)', 'sabre'); await fadeOut(10); return false; }
  await say('* Ela abaixa a lâmina e ri, sem fôlego. É a primeira vez que alguém no vale ouve a Tereza rir.');
  await say('Aprendeu. Você errou o primeiro de propósito. Eu vi. — Esse golpe agora é seu. Golpe de caçadora. O segundo sempre acerta.', 'sabre');
  await sis19('Aviso', 'Técnica nova: GOLPE DE CAÇADORA. Marca o alvo; se ele já estava MARCADO, bate x1.9.');
  await fadeOut(10); return true;
}
TEC3.cacadora40 = { quem: 'bau', lv: 1, nm: 'Golpe de Caçadora', ac: 3, t: 0, pm: 14, rec: 2, alvo: 'ini', alc: [1, 1], humanoTb: true,
  d: 'O que a Tereza ensinou: o primeiro golpe mostra o caminho. x1.0 e MARCA; se o alvo já estava MARCADO: x1.9.',
  run: async (u, o) => { const m = !!(o.st && o.st.marcado); await golpe(u, o, m ? 1.9 : 1.0); if (o.hp > 0) aplicarEst3(o, 'marcado', 2, 100, true); falaArena(m ? 'O segundo sempre acerta.' : 'Primeiro golpe: mostra o caminho.'); } };

// ================= no vale: falar com eles leva as missões =================
{ const _vf40 = vmFalar; vmFalar = async function (n) {
  const F = G.flags;
  if (n && n.k === 'otavio' && F.c7Fim) {
    const s = F.ot40 || 0;
    if (s === 0) { await otavio40a(); F.ot40 = 1; salvar3(); return; }
    if (s === 1) { if (temMat40(CUSTO_OT40)) { await otavio40b(); F.ot40 = 2; salvar3(); return; }
      await say('A torre? — ' + custoTxt3(CUSTO_OT40) + '. Eu fiz a conta três vezes. Pedra é o que falta sempre. A pedreira fica pelo portão.', 'otavio'); return; }
    if (s === 2) { await say('De noite! A luneta só presta de noite. Sobe lá comigo depois que escurecer.', 'otavio'); return; }
  }
  if (n && n.k === 'sabre' && F.sabreFica3 && F.c7Fim) {
    const s = F.te40 || 0;
    if (s === 0) { const ok = await tereza40a(); if (ok) { F.te40 = 2; salvar3(); await tereza40b(); salvar3(); } else { F.te40 = 1; salvar3(); } return; }
    if (s === 1) { const ok = await tereza40a(); if (ok) { F.te40 = 2; salvar3(); await tereza40b(); salvar3(); } return; }
    if (s === 2) { const ok = await tereza40c(); if (ok) { F.te40 = 3; salvar3(); } return; }
  }
  return _vf40.apply(this, arguments); }; }
VALE7.push(
  { quem: 'o Otávio', tit: 'O Observatório', vis: () => fl7('c7Fim'), feita: () => (G.flags.ot40 || 0) >= 4, desc: 'O Otávio mora numa tenda desde o primeiro dia. Choveu.',
    passos: [['Falar com o Otávio', () => (G.flags.ot40 || 0) >= 1], ['Juntar ' + custoTxt3(CUSTO_OT40) + ' e falar com ele', () => (G.flags.ot40 || 0) >= 2], ['De noite, a luneta', () => (G.flags.ot40 || 0) >= 4]] },
  { quem: 'a Tereza', tit: 'O Cartaz', vis: () => fl7('c7Fim') && fl7('sabreFica3'), feita: () => (G.flags.te40 || 0) >= 3, desc: 'Um cavaleiro passou pelo portão de madrugada. A caçadora não dormiu.',
    passos: [['Falar com ela no portão', () => (G.flags.te40 || 0) >= 1], ['O acampamento no Bosque Velho', () => (G.flags.te40 || 0) >= 2], ['Treinar com ela', () => (G.flags.te40 || 0) >= 3]] });
