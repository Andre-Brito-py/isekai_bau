// ================= T3 v19: O CORETO E O CASAL PÉ DE VALSA NO VALE =================
// Pedido: "na saída do ônibus, no capítulo 5, falou o pessoal que ficava fora dele, nosso casal pé de valsa, pode adicionar
// eles também? com o coreto (a praça em cima da casca de tartaruga) à vila?". Da T2: a DONA MARLENE (52 anos de casada) e o
// SEU VALDIR (virou o jabuti do coreto na masmorra; na missão "Dois Pés para a Valsa" voltou a ser gente: cabo do exército,
// bigode fino, dois pés esquerdos; o casco ficou de calço segurando o coreto). Eles moravam no Vão, fora do 31.
// - A CENA (no vale, depois da Rua do 31): noite do rádio; a Profª Neide faz a chamada e para no banco 4 e no banco 5:
//   faltou gente, os de FORA do ônibus. A Lume cantarola a VALSA DO CORETO, a tampa abre, e o coreto sai do Vão inteiro,
//   com a Dona Marlene sentada na grade (e o Seu Valdir de gente, ou o jabuti dormindo embaixo, conforme a herança).
// - A PRAÇA DO CORETO: do outro lado do rio, ao norte da Rua do 31 (piso de praça, dois lampiões de praça, o coreto de
//   luzinhas no casco). Os dois MORAM no coreto. Rotina: de manhã a Marlene dá aula de valsa para a criançada na praça e o
//   Valdir cochila no banco; de tarde, ela na pastelaria do Ozório e ele contando do exército para o Vô Quirino; no fim da
//   tarde, OS DOIS DANÇAM no coreto (noite do rádio: vão para o 31 com todo mundo).
// - BAILE NO CORETO (1x por dia, falando com eles ou no coreto): o vale dança; as próximas 3 lutas começam com o grupo em
//   VELA (o primeiro golpe em cada um sai pela metade). Igual à T2: "Sábado é todo dia agora".
const herCoreto19 = () => { const H = G.her2 || {}, b = H.base || {};
  const marl = b.marlene || (H.t1 && H.t1.esc && H.t1.esc.marlene) || 'conosco', valdirH = !!(b.valdirHumano || (H.flags && H.flags.valdirHumano));
  return { marlene: !!marl, valdirH, veio: !b.comodos || b.comodos.includes('coreto') || !!(H.flags && H.flags.coretoVeio) }; };
const coretoVale19 = () => !!(G.flags && G.flags.coreto19);
// ---------- a arte: o coreto de Velhágua nas costas do jabuti (ou no casco de calço) ----------
function coretoArt19(t, noite) {
  const sem = herCoreto19().valdirH, f = Math.floor(t / 40) % 2, luz = Math.floor(t / 12) % 3, k = 'cor19' + f + luz + (sem ? 's' : '') + (noite ? 'n' : '');
  if (A3[k]) return A3[k];
  const P = new Pix(104, 92), Cs = ramp('#6a7a3a'), Cp = ramp('#8a9a4a'), Pe = ramp('#8a8a5a'), Br = ramp('#e8e0d0'), Tl = ramp('#b84a3a');
  if (!sem) for (const [x, y] of [[14, 80], [32, 84], [66, 84], [84, 80]]) { P.ball(x, y, 7, 5, Pe); P.rect(x - 5, y + 2, 10, 3, Pe[1]); }
  else for (const x of [16, 40, 60, 84]) P.rect(x - 4, 84, 8, 5, '#7a6a5a');
  P.ball(50, 72, 44, 18, Cs, { amb: 0.3 });
  for (let i = 0; i < 7; i++) { const cx = 14 + i * 12, cy = 70 + (i % 2) * 6; for (let a = 0; a < 6; a++) { const an = a / 6 * Math.PI * 2; P.p(Math.round(cx + Math.cos(an) * 5), Math.round(cy + Math.sin(an) * 3), Cs[0]); } P.p(cx, cy, Cp[3]); }
  P.rect(8, 86, 84, 2, Cs[0]);
  const hy = 74 + f;
  if (!sem) { P.ball(98, hy, 6, 6, Pe); P.ball(92, hy + 2, 5, 4, Pe); P.rect(98, hy - 2, 3, 1, '#2a2418'); P.p(102, hy + 2, '#2a2418'); if (f) { P.p(103, hy - 6, '#f4ecff'); P.p(101, hy - 9, '#c8c0e8'); } }
  else { P.ball(93, 76, 4, 3, ramp('#3a3a2a')); for (let i = 0; i < 5; i++) P.p(90 + i * 2, 70 - (i % 2), '#ffe066'); }
  P.ball(50, 56, 34, 7, ramp('#c8b898'), { amb: 0.5 }); P.rect(18, 56, 64, 4, '#8a7a5a');
  for (let x = 20; x <= 80; x += 3) P.rect(x, 48, 1, 8, Br[1]); P.rect(18, 47, 64, 2, Br[3]);
  for (const x of [20, 36, 50, 64, 80]) P.cyl(x - 1, 24, 3, 32, Br);
  P.poly([[14, 26], [50, 2], [86, 26]], (x, y) => P.tone(Tl, 0.75 - (y / 30) + (x < 50 ? 0.1 : -0.1), x, y));
  P.rect(14, 25, 72, 3, Tl[0]); for (let x = 16; x < 86; x += 4) P.p(x, 28, Tl[1]); P.rect(49, 0, 2, 4, '#d8b050'); P.p(50, 0, '#ffe680');
  const cs = ['#ffe066', '#ff8aa8', '#8fe3ff']; for (let i = 0; i < 12; i++) { const x = 16 + i * 6, y = 30 + Math.round(Math.sin(i / 11 * Math.PI) * 4); P.p(x, y, cs[(i + luz) % 3]); if (noite) P.p(x, y + 1, cs[(i + luz) % 3]); }
  P.rect(30, 40, 1, 8, '#3a3440'); P.rect(27, 38, 7, 3, '#f2ecdc'); P.rect(60, 42, 6, 2, '#7a5a3a'); P.rect(60, 44, 1, 4, '#5a3a2a'); P.rect(65, 44, 1, 4, '#5a3a2a');
  const c0 = P.canvas(), r = reduz10(c0, 0.8) || c0; return A3[k] = r;
}
function lampPraca19(noite, t) { return memo3('lpp19' + (noite ? 'n' : '') + (Math.floor(t / 14) % 2), () => { const c = mk(10, 34), g = c.getContext('2d'); g.fillStyle = '#3a3a48'; g.fillRect(4, 8, 2, 24); g.fillRect(2, 31, 6, 3); g.fillRect(1, 2, 8, 6);
  g.fillStyle = noite ? (Math.floor(t / 14) % 2 ? '#ffe890' : '#fff4c0') : '#d8d0b0'; g.fillRect(2, 3, 6, 4); g.fillStyle = '#3a3a48'; g.fillRect(4, 0, 2, 2); return c; }); }
// ---------- o lugar no vale ----------
{ const _vx19 = vmExtraObjs; vmExtraObjs = function (obj, set, T) { _vx19.apply(this, arguments);
  if (!coretoVale19()) return;
  for (let y = 9; y <= 14; y++) for (let x = 35; x <= 43; x++) if (T[y] && (T[y][x] === 'grama' || T[y][x] === 'terra')) set(x, y, 'praca');
  for (let y = 14; y <= 15; y++) set(39, y, 'praca');
  obj('coreto19', 37, 10, 5, 3, { nome: 'O Coreto' });
  obj('lampP19', 35, 12, 1, 1, { nome: 'Lampião da praça' }); obj('lampP19', 43, 12, 1, 1, { nome: 'Lampião da praça' });
}; }
{ const _va19 = vmArt; vmArt = function (o, noite) { if (o.k === 'coreto19') return coretoArt19(FRAME, noite); if (o.k === 'lampP19') return lampPraca19(noite, FRAME); return _va19.apply(this, arguments); }; }
{ const _vl19 = vmLuzesExtra; vmLuzesExtra = function (furo) { _vl19.apply(this, arguments); if (!coretoVale19()) return; const o = VMG.objs.find(q => q.k === 'coreto19'); if (o) { furo(o.x * 16 + 40, o.y * 16 + 10, 52, 0.8); }
  for (const l of VMG.objs.filter(q => q.k === 'lampP19')) furo(l.x * 16 + 8, l.y * 16 - 10, 30, 0.85); }; }
Object.assign(VMLUG, { coreto19: [[38, 13], [40, 13], [36, 11], [42, 11]], baile19: [[39, 13], [38, 13]], aulaValsa19: [[37, 13], [41, 13], [39, 14]] });
// ---------- o casal ----------
Object.assign(HUM13, {
  marlene19: { h: 44, skin: '#e0b090', hair: '#e8e4ec', hairStyle: 'coque', top: '#8ab0d8', bottom: '#8ab0d8', coat: '#a87ac8',
    extra: (P, o) => { if (o.view === 'f') for (let i = 0; i < 4; i++) P.p(o.cx - 3 + i * 2, o.tT + 8 + (i % 2) * 4, '#f0e8f8'); } },
  valdir19: { h: 46, skin: '#d8a882', hair: '#e8e4e0', top: '#5a6a8a', bottom: '#3a3a48', acc: '#d8b050',
    extra: (P, o) => { if (o.view === 'f') { P.p(o.cx - 2, o.hcY + 2, '#c8c4c0'); P.p(o.cx - 1, o.hcY + 2, '#e8e4e0'); P.p(o.cx + 1, o.hcY + 2, '#e8e4e0'); P.p(o.cx + 2, o.hcY + 2, '#c8c4c0'); } else if (o.view === 's') { P.p(o.cx + 2, o.hcY + 2, '#e8e4e0'); P.p(o.cx + 3, o.hcY + 2, '#c8c4c0'); } } }
});
const sprHum19 = k => (n, t) => { const H13 = humano13(k), lado = n.dir[0] !== 0, costas = !lado && n.dir[1] < 0, L = lado ? H13.s : costas ? H13.b : H13.f, fr = n.anda ? Math.floor(t / 9) % L.length : 0;
  const c = L[fr], key = '_v19'; return c[key] || (c[key] = (() => { const r = reduz10(c, 0.62) || c; r._esq = false; return r; })()); };
const ROT19 = {
  marlene19: h => h >= 7 && h < 11 ? ['aulaValsa19', 'treinar'] : h >= 11 && h < 14 ? ['pastelaria', 'sentado'] : h >= 14 && h < 17.5 ? ['coreto19', 'sentado'] : (typeof radio5 === 'function' && radio5()) ? ['onibusR', 'sentado'] : h >= 17.5 && h < 22 ? ['baile19', 'correr'] : ['coreto19', 'sentado'],
  valdir19: h => h >= 7 && h < 11 ? ['coreto19', 'sentado'] : h >= 11 && h < 15 ? ['fogo', 'sentado'] : h >= 15 && h < 17.5 ? ['coreto19', 'ler'] : (typeof radio5 === 'function' && radio5()) ? ['onibusR', 'sentado'] : h >= 17.5 && h < 22 ? ['baile19', 'correr'] : ['coreto19', 'sentado']
};
const DEF19 = {
  marlene19: { k: 'marlene19', nome: 'Dona Marlene', papel: 'a professora de valsa', casa: 6, voz: 520, spr: sprHum19('marlene19'), rot: ROT19.marlene19, cond: () => coretoVale19() && herCoreto19().marlene, conv19: true },
  valdir19: { k: 'valdir19', nome: 'Seu Valdir', papel: 'o cabo do coreto', casa: 6, voz: 200, spr: sprHum19('valdir19'), rot: ROT19.valdir19, cond: () => coretoVale19() && herCoreto19().valdirH, conv19: true }
};
for (const [k, D] of Object.entries(DEF19)) { MORADORES3.push(D); M3[k] = D; }
WHO.marlene = WHO.marlene || { name: () => 'Dona Marlene', portrait: () => PT('marlene'), voice: () => sfx('blip', 520), col: '#f0e0f0' };
WHO.valdir = WHO.valdir || { name: () => 'Seu Valdir', portrait: () => PT('valdir'), voice: () => sfx('blipLow', 200), col: '#e0e4f0' };
WHO.marlene19 = WHO.marlene; WHO.valdir19 = WHO.valdir;
// conversa (vale): o baile e as falas
const FALA_MARL19 = ['Um, dois, três. Um, dois, três. — Não, Tonico, o três não é um pulo. O três é um SUSPIRO.', 'Cinquenta e dois anos de casada e ele ainda pisa no meu pé. Eu ainda deixo. É o segredo.', 'Esse vale tem chão bom para dançar. Chão de quem trabalhou o dia inteiro e ainda tem perna para a noite.', 'Ô, mala! — Desculpa. Baú. O senhor vai ser sempre a mala para mim. É carinho.', 'A Lume dança bem. Ela conduz, sabia? Você deixa ela conduzir. Homem esperto.'];
const FALA_VALD19 = ['Eu fui cabo do exército. Dois anos. Ela me mandava uma carta toda semana com um passo de dança desenhado.', '...O casco ficou lá embaixo, de calço. Eu durmo nele às vezes. Hábito de jabuti.', 'Moço baú. Agora eu sei a minha cara. É a cara de quem foi muito feliz.', 'Um vale de verdade. Com chão. Com céu. Com gente que não esquece. — A Marlene chorou a noite inteira. De alegria. Não conta que eu contei.'];
async function baile19() {
  const dia = Math.floor(hora3() / 1440);
  if (G.flags.baileDia19 === dia) { await say(herCoreto19().valdirH ? 'Hoje já teve baile, filho. Amanhã tem de novo. Sábado é todo dia agora.' : '...Zzz... ...amanhã... tem baile... de novo... zzz...', herCoreto19().valdirH ? 'valdir' : 'marlene'); return; }
  G.flags.baileDia19 = dia; G.valsa19 = 3; await fadeOut(14);
  V.scene = 'card3'; const p = cartao3(['Baile no coreto', 'um, dois, três; um, dois, três'], { n: 160 }); await fadeIn(10); await p; await fadeOut(10);
  await say('* O vale inteiro desce para a praça do coreto. As luzinhas acendem no tempo da música. ' + (herCoreto19().valdirH ? 'O Seu Valdir conduz a Lume. A Dona Marlene conduz a Rita, que reclama e não erra um passo.' : 'A Dona Marlene conduz a Lume, e o jabuti embaixo balança devagar, no tempo.') + ' O Tiago dança com a Lurdinha em cima dos pés dele. Você gira sozinho, de tampa aberta, e ninguém acha estranho.');
  if (temBeijo3()) await say('* Na última valsa, a Lume vem buscar você. Ela não pergunta. Ela nunca pergunta.');
  sfx('heal'); await say('[BAILE NO CORETO: nas próximas 3 lutas, o grupo começa em VELA (o primeiro golpe em cada um sai pela metade).]', 'sis');
}
async function falaCasal19(n) {
  const ops = [{ curto: 'Baile no coreto', txt: 'Pedir um baile (1 por dia).' }, { curto: 'Conversar', txt: 'Puxar conversa.' }, { curto: 'Deixar', txt: 'Até mais.' }];
  const r = await choose('* ' + (n.k === 'valdir19' ? 'O Seu Valdir ajeita o bigode.' : 'A Dona Marlene te olha por cima dos óculos.'), ops.map(o => o.curto), n.k === 'valdir19' ? 'valdir' : 'marlene', 2);
  if (r === 0) return baile19();
  if (r === 1) { const L = n.k === 'valdir19' ? FALA_VALD19 : FALA_MARL19, i = (G.flags['fc19' + n.k] = ((G.flags['fc19' + n.k] || 0) + 1)) % L.length; await say(L[i], n.k === 'valdir19' ? 'valdir' : 'marlene'); }
}
{ const _fm19 = vmFalar; vmFalar = async function (n) { if (n && n.def && n.def.conv19) { n.dir = [Math.sign(VM.px - n.x) || 0, 0]; return falaCasal19(n); } return _fm19.apply(this, arguments); }; }
{ const _vu19 = vmUsar; vmUsar = async function (o) {
  if (o && o.k === 'coreto19') { const sem = herCoreto19().valdirH;
    const r = await choose('* O CORETO de Velhágua, ' + (sem ? 'em cima do casco vazio que ficou de calço.' : 'nas costas do Seu Valdir, que dorme de jabuti.') + ' A grade, as colunas brancas, o telhado vermelho, o varal de luzinhas.', ['Baile no coreto', 'Ler o banco', 'Sair'], 'n', 2);
    if (r === 0) return baile19();
    if (r === 1) return say('* No banco de dentro do coreto, riscado a canivete, bem antigo: "V + M, 1972". Embaixo, mais novo, numa letra que você conhece: "+ B + L". A Lume jura que não foi ela.');
    return; }
  if (o && o.k === 'lampP19') return say('* Um lampião de praça. Ele acende sozinho quando alguém começa a valsa.');
  return _vu19.apply(this, arguments); }; }
// a valsa vale nas lutas
{ const _a19 = arena3; arena3 = function (cfg) { const p = _a19.apply(this, arguments);
  try { if (AR && (G.valsa19 || 0) > 0 && !(cfg && (cfg.treino || cfg.teste))) { G.valsa19--; for (const u of AR.u) if (u.lado === 'p' && !u.invocada) aplicarEst3(u, 'vela', 1, 100, true); (async () => { await wait(40); falaArena('A valsa do coreto ainda está nos pés: VELA.'); })(); } } catch (e) { }
  return p; }; }
// ---------- a cena: o coreto atravessa o Vão ----------
const pendCoreto19 = () => !coretoVale19() && typeof onibusFora3 === 'function' && onibusFora3() && G.flags.ruas31 && herCoreto19().marlene && !(typeof VM !== 'undefined' && VM.cut5);
async function cenaCoreto19() {
  const H = herCoreto19();
  G.hora3 = Math.floor(hora3() / 1440) * 1440 + 19 * 60 + 30; vmConstruir(); vmMontarNPCs();
  VM.px = 40 * 16; VM.py = 15 * 16 + 4; VM.dir = [0, -1]; VM.ocup = true;
  for (const n of VM.npcs) if (n.def || ['lume', 'rita', 'tiago'].includes(n.k)) { n.sumiu = false; n.cam = []; n.espera = 9999; const [tx, ty] = vmPerto(36 + Math.floor(Math.random() * 10), 14 + Math.floor(Math.random() * 3)); n.x = tx * 16 + 8; n.y = ty * 16 + 12; n.dir = [0, -1]; }
  const fx = { t: 0, fase: '' };
  cena3(t => { VM.tk++; vmDesenha(t); fx.t++;
    if (fx.fase) { const [cx, cy] = VM.cam, rx = 39 * 16 + 8 - cx, ry = 11 * 16 - cy; const k = Math.min(1, fx.t / 40);
      if (fx.fase === 'rasgo' || fx.fase === 'sai') { bx.fillStyle = '#100810'; bx.beginPath(); bx.ellipse(rx, ry, 36 * k + 2, 28 * k, 0, 0, 7); bx.fill(); bx.strokeStyle = '#ffb040'; bx.lineWidth = 2; bx.beginPath(); bx.ellipse(rx, ry, 36 * k + 3, 28 * k + 1, 0, 0, 7); bx.stroke(); bx.lineWidth = 1; }
      if (fx.fase === 'sai') { const a = Math.min(1, fx.s++ / 80), c = coretoArt19(t, true); bx.globalAlpha = a; bx.drawImage(c, Math.round(rx - c.width / 2), Math.round(ry + 22 - c.height * a)); bx.globalAlpha = 1; luz3(rx, ry - 10, 60, '#ffe890', 0.3 * a); }
      if (fx.fase === 'luz') { const cs = ['#ffe066', '#ff8aa8', '#8fe3ff']; for (let i = 0; i < 8; i++) { bx.fillStyle = cs[(i + Math.floor(t / 10)) % 3]; bx.fillRect(Math.round(rx - 40 + i * 11), Math.round(ry - 30 + Math.sin(t / 20 + i) * 6), 2, 2); } } } }, []); await fadeIn(20);
  await say('* Noite de rádio. O vale inteiro em volta do 31, o Ozório servindo pastel, a gata no teto. A Profª Neide, por hábito, faz a chamada.');
  await say('Ozório, presente. Musgo, presente. Ofélia, Madame, Dona Cida, presentes. — Banco quatro.', 'neide');
  await say('* Silêncio. A Neide abaixa a prancheta.');
  await say('...Banco quatro. Banco cinco. — Valdir e Marlene Souza. — Eles não viajavam DENTRO do ônibus, viajavam do lado de FORA. No Vão. Eles ficaram lá. Ninguém trouxe eles.', 'neide');
  await say('* A Lume para de comer o pastel. Ela olha para o baú. E começa a cantarolar, baixinho, sem querer, uma valsa. A VALSA DO CORETO, que ela aprendeu lá embaixo, na masmorra, de uma banda que tocou até o fim.');
  await say('Um, dois, três... — Eu sei onde eles estão. Eles estão onde a valsa termina.', 'lume');
  await say('* A sua tampa vibra no tempo da música. Um, dois, três. Você abre. Mais. Mais do que uma tampa abre.');
  fx.fase = 'rasgo'; fx.t = 0; sfx('rune'); shake(8); await wait(50);
  await say('* Do outro lado do rio, no capim alto, o ar RASGA. E de dentro do rasgo vem música: uma valsa de banda, com tuba e pratos, longe, como rádio de vizinho.');
  fx.fase = 'sai'; fx.s = 0; sfx('crit'); shake(10); await wait(90);
  fx.fase = 'luz';
  await say(H.valdirH ? '* E sai um CORETO. Inteiro: grade, colunas brancas, telhado vermelho, varal de luzinhas piscando no tempo da valsa. Embaixo, de calço, um casco enorme de jabuti, vazio. Em cima, na grade, uma senhora de coque branco e um senhor de bigode fino, de braço dado.'
    : '* E sai um CORETO. Inteiro: grade, colunas brancas, telhado vermelho, varal de luzinhas piscando no tempo da valsa. Embaixo, carregando tudo nas costas, um jabuti enorme, dormindo. Em cima, na grade, uma senhora de coque branco, de leque na mão.');
  await say('Ora, se não é a MALA! — A gente ouviu a valsa lá do Vão e ' + (H.valdirH ? 'esse teimoso aqui pegou na minha mão e disse "é agora, Marlene".' : 'o teimoso aqui embaixo LEVANTOU. Cinquenta e dois anos sem levantar pra nada, e levantou pra isso.'), 'marlene');
  if (H.valdirH) await say('...Um vale. — Um vale de verdade, Marlene. Com chão. Com céu. — Com GENTE.', 'valdir');
  else await say('* O jabuti abre um olho, olha o vale, o rio, o povo. Fecha o olho. Sorri. Dá para ver um jabuti sorrir, se você já viu um.');
  await say('Banco quatro, presente. Banco cinco, presente. — Pronto. Agora a chamada fecha.', 'neide');
  await say('* E o vale, que nunca viu uma valsa na vida, aprende uma naquela noite. O Zacarias dança com a Dona Fia. O Tonico pisa em todo mundo. A Profª Neide não dança: ela fica sentada no degrau do 31, de prancheta no colo, sorrindo.');
  if (temBeijo3()) await say('* E a Lume, no meio da praça, estende a mão para você. "Um, dois, três", ela diz. "Eu conduzo."');
  await fadeOut(20); VM.ocup = false;
  G.flags.coreto19 = true; G.hora3 = Math.floor(hora3() / 1440) * 1440 + 1440 * 2 + 10 * 60; vmConstruir(); vmMontarNPCs();
  V.scene = 'card3'; const p = cartao3(['Dois dias depois.'], { n: 120 }); await fadeIn(16); await p; await fadeOut(10);
  VM.px = 39 * 16 + 8; VM.py = 15 * 16 + 4;
  cena3(t => { VM.tk++; for (const n of VM.npcs) vmAtualizaNPC(n); vmDesenha(t); }, []); await fadeIn(20);
  await say('* A PRAÇA DO CORETO, do outro lado do rio, ao norte da Rua do 31: o Zacarias calçou o chão, o Juvenal pintou os bancos, e a Madame Pavio doou dois lampiões de praça (e cobrou a instalação).');
  await say('[O CORETO: a Dona Marlene' + (H.valdirH ? ' e o Seu Valdir moram nele' : ' mora nele, com o Seu Valdir de jabuti embaixo') + '. De manhã tem aula de valsa para a criançada; no fim da tarde, os dois dançam. Peça um BAILE (1 por dia): as próximas 3 lutas começam com o grupo em VELA.]', 'sis');
  salvar3();
}
{ const _vmA19 = vmAtualiza; vmAtualiza = function () { const r = _vmA19.apply(this, arguments);
  try { if (!VM.acao && !VM.ocup && !UI.top() && V.fade < 0.3 && pendCoreto19() && !pendente18()) VM.acao = { tipo: 'obj', o: { k: 'coretoChega19' } }; } catch (e) { }
  return r; }; }
{ const _vu19b = vmUsar; vmUsar = async function (o) { if (o && o.k === 'coretoChega19') { await cenaCoreto19(); return 'saiu'; } return _vu19b.apply(this, arguments); }; }
