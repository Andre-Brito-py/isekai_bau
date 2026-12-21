// ================= T4 v23: O OTÁVIO NA CAPITAL (o usuário: "onde está o Otávio? quero mais relevância dele na T4") =================
// ROTINA POR HORA (mapas4.py): 7-12 estuda na porta do Observatório · 12-14 almoça na Pastelaria do Seu Ozório · 14-17 dá
// AULA na Escola de Lança da Rita (magia para os alunos dela) · 17-24 na luneta, na porta do Observatório · madrugada, dorme.
// FICHA (falar com ele): Conversar · AULA DE MAGIA (1x por dia: ele aponta UMA fusão que você ainda não descobriu, com os
// dois sigilos — depois é só pesquisar no Grimório) · BATIZAR uma criatura (como na tenda da T3) · LER O CÉU (o objetivo
// de agora e o MAPA DAS ESTRELAS PARADAS: cada Parado vencido é uma estrela que voltou a piscar).
// No MAPA (aba AQUI), as PESSOAS com rotina aparecem na lista com o lugar onde estão naquela hora.
const NOMEP4 = { otavio: 'O Otávio', ozorio: 'O Seu Ozório', madamePavio: 'A Madame Pavio', ofelia: 'A Ofélia', musgo: 'O Musgo', cidaGata: 'A Dona Cida', marlene19: 'A Dona Marlene', valdir19: 'O Seu Valdir', amp: 'A Ampulheta', sino: 'O Sino', caixa45: 'A Caixa' };
{ const _lg4 = lugares4; lugares4 = function (mp) { const L = _lg4.apply(this, arguments), d = CIDADES12[mp];
  for (const n of (d && d.npcs) || []) { if (!n.horas || !NOMEP4[n.p]) continue; if (n.cond && COND4[n.cond] && !COND4[n.cond]()) continue;
    const R = rotHora4(n); if (R.r === 'casa' || (typeof dentroBau4 === 'function' && dentroBau4(n.p))) continue; const q = R.r[0];
    L.push({ nm: '· ' + NOMEP4[n.p], x: q[0], y: q[1], w: 1, h: 1, tipo: 'pessoa', ks: n.ks, pessoa: n.p }); }
  return L; }; }
{ const _dl4 = descLugar4; descLugar4 = function (L, mp) { if (L && L.tipo === 'pessoa') return L.pessoa === 'otavio' ? 'Agora, pela rotina dele. Fale com ele: aula de magia, batizar criatura, ler o céu.' : 'Onde está agora, pela rotina.'; return _dl4.apply(this, arguments); }; }

const FALA_OT4 = ['Um ano de Capital e eu ainda não me acostumo com teto. Teto de pedra. Não vaza. Que coisa estranha, um teto que não vaza.', 'Dou aula na escola da Rita à tarde. Ela ensina lança, eu ensino sigilo. Os alunos dela acertam o sigilo com força demais. Os meus erram a lança com educação.', 'A sua moça corrigiu o meu livro de novo. "Glifo torto." Ela tem razão. Ela sempre tem razão. É insuportável. Eu adoro.', 'A Regência de Auren me mandou uma carta: querem o Observatório "para fins de Estado". Eu respondi que a luneta só aponta para cima. Eles não entenderam a piada. Eu também não era piada.'];
function estrelas4() { const F = G.flags; return [
  { nm: 'A estrela do Vau', ok: (F.c4s || 0) >= 5, d: 'parou quando o Colosso subiu o rio; voltou a piscar quando ele caiu.' },
  { nm: 'A estrela do Norte', ok: (F.c2s4 || 0) >= 4, d: 'a que não piscava na lua cheia. A Pele Velha.' },
  { nm: 'A estrela do Leste', ok: (F.c3s4 || 0) >= 4, d: 'em cima da montanha dos anões. A duna parada.' },
  { nm: 'A estrela do Oeste', ok: (F.c4m4 || 0) >= 6, d: 'em cima do mar de Salgema. Voltou a piscar no mesmo instante em que o mar voltou a cantar.' },
  { nm: 'A estrela do Sul', ok: false, d: (F.c5m4 || 0) >= 7 ? 'ela NÃO voltou a piscar. Ela andou. Uma estrela parada não anda. Essa andou um palmo para o norte, para cima da Floresta de Vidro, e parou de novo.' : 'parada em cima do deserto. Ninguém mexeu com ela ainda.' }]; }
async function lerCeu4() {
  const E = estrelas4(), H = histT4_4(), n = E.filter(e => e.ok).length;
  await say('Olha pela luneta. — Não, não para a lua. Para as que NÃO piscam. Eu chamo de estrelas paradas. Cada uma em cima de um lugar onde alguma coisa parou de respirar.', 'otavio');
  for (const e of E) await say('[' + e.nm + ': ' + (e.ok ? '{g}pisca de novo{/} — ' + e.d : '{r}parada{/}.') + ']', 'sis');
  await say(n >= E.length ? 'Ainda tem mais. Lá para o mar. Lá para o sul. Elas não piscam e eu não durmo. Quando você estiver pronto, eu te digo onde.' : 'A próxima que parou está ali. — Eu sei que você vai. Eu só anoto. Alguém tem que anotar.', 'otavio');
  if (H && H.nm) await say('E o que você tem que fazer agora, pelo que as estrelas e a Neide me contam: "' + H.nm + '"' + (H.onde ? ', em ' + H.onde : '') + '.', 'otavio');
}
async function aulaOtavio4() {
  const d = dia5(), F = G.flags; if (F.aulaOt4 === d) return say('Uma aula por dia. Cabeça cheia não guarda sigilo. Volta amanhã. — E come alguma coisa.', 'otavio');
  const Gm = grim3(), S = selos8(), E = (Gm.elems || []).filter(e => ELX3[e]), falta = Object.keys(FUS8).filter(k => !S[k] && k.split('+').every(e => E.includes(e)));
  if (!falta.length) return say('Com os sigilos que você tem, não sobrou fusão escondida. Você precisa de sigilo novo. Os sigilos aparecem quando você vai a lugar novo. Vai a lugar novo.', 'otavio');
  F.aulaOt4 = d; const k = falta[Math.floor((d * 7) % falta.length)], [a, b] = k.split('+');
  await say('* O Otávio puxa um giz do bolso e desenha no chão, rápido, com a língua de fora: um ' + ELX3[a].nm + ' de um lado, um ' + ELX3[b].nm + ' do outro, e uma linha que quase encosta.', 'n');
  await say('Esses dois. — Não me pergunte o que dá. Eu sei que FECHA, não sei o que SAI. Pesquisa no Grimório: ' + ELX3[a].nm + ' com ' + ELX3[b].nm + '. Gasta uma tinta e me conta.', 'otavio');
  sfx('rune');
}
async function fichaOtavio4() {
  for (;;) { const ops = [{ k: 'fala', label: 'Conversar', d: '' }, { k: 'aula', label: 'Aula de magia', d: '1x por dia: ele aponta uma fusão que você ainda não descobriu.' + (G.flags.aulaOt4 === dia5() ? ' (hoje já teve)' : '') },
    { k: 'batizar', label: 'Batizar uma criatura', d: 'Dar nome a uma criatura do Inventário Vivo: com nome, ela fica mais forte.' }, { k: 'ceu', label: 'Ler o céu', d: 'As estrelas paradas, e o que fazer agora.' }, { k: 'sair', label: 'Até mais', d: '' }];
    const i = await list({ x: -OXW() + Math.max(6, (W - 190) / 2), y: 50, w: 190, title: 'O Otávio', items: ops, desc: n => ops[n] && ops[n].d, descY: 196 }); const k = i < 0 ? 'sair' : ops[i].k;
    if (k === 'sair') return;
    if (k === 'fala') { const n = (G.flags.fOt4 = (G.flags.fOt4 || 0) + 1); await say(FALA_OT4[n % FALA_OT4.length], 'otavio'); }
    if (k === 'aula') await aulaOtavio4();
    if (k === 'batizar') { if (!(G.criaturas || []).length) await say('Batizar quem? A sua barriga está vazia. — Engole um bicho primeiro. Com carinho.', 'otavio'); else await telaBatizar3(); }
    if (k === 'ceu') await lerCeu4(); }
}
{ const _opO = opsReino4; opsReino4 = function () { const L = _opO.apply(this, arguments); L.push({ k: 'srv4_otavio', label: 'O Otávio', d: '' }); return L; }; }
{ const _usO = usarReino4; usarReino4 = async function (k) { if (k === 'srv4_otavio') return fichaOtavio4();
  if (k === 'observ') { const h = hora4h(); return say('* O Observatório: a luneta grande aponta para o Norte. Na porta, um papel com a letra do Otávio: "Estudo aqui de manhã (7h-12h). Almoço no Ozório. Aula na escola da Rita (14h-17h). Luneta de noite (17h-24h). Não mexer na lente. (Baú, isso é com você.)"' + (((h >= 7 && h < 12) || h >= 17) ? ' O Otávio está aí na frente.' : '')); } return _usO.apply(this, arguments); }; }
