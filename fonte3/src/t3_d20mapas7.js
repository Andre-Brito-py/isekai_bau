// ================= O D20 PELO CAMINHO EM TODOS OS MAPAS (pedido do usuário: "coloque essa mecânica de precisar usar o dado
// pelo caminho em outros mapas do jogo também, para dar bem a impressão de uma mecânica D20").
//  1) TRAVESSIAS (O Passo Gelado do Cap. 4, A Cisterna do Relógio do Cap. 5, A Costa Calada do Cap. 6): alguns TRECHOS
//     do caminho têm um d20 desenhado no mapa. Chegar a esse ponto pede um TESTE (gelo fino, fenda, nevasca / engrenagens,
//     escada que gira, vapor / pedras escorregadias, onda, neblina). Sempre há uma saída SEM teste, que cobra um pouco.
//     Falhou: o grupo perde 15% da vida da rota (na Cisterna, também 1 de areia). Crítico: um atalho (+10% de vida, ou +1
//     de areia). Cada trecho é resolvido uma vez (fica marcado como feito).
//  2) O VALE: todo dia aparecem 2 IMPREVISTOS em lugares da vila (balde no poço, roupa no alto da árvore, queda de braço
//     com a Rita, a viga torta, a história na fogueira, o caldeirão do Afonso...), marcados com um d20 em cima. Resolver
//     dá cobre, material, ou INSPIRAÇÃO (a que deixa rolar o dado de novo). Uma vez por dia cada.

// ---------- 1) os trechos das travessias ----------
const HAZ7 = {
  gelo: { p: '* O caminho atravessa um lago congelado. O gelo estala a cada passo, e lá embaixo a água é escura.', ops: [
    { curto: 'Pisar leve', txt: 'Ir devagar, distribuindo o peso.', teste: { pericia: 'acrobacia', cd: 13 } },
    { curto: 'Ler o gelo', txt: 'Procurar onde o gelo é grosso.', teste: { pericia: 'percepcao', cd: 12 } }], ok: '* Do outro lado. O gelo reclama, mas aguenta.', falha: '* CRACK. Água até a cintura, por um segundo que dura uma vida. Saem todos, tremendo.', volta: 'Contornar o lago pela margem (frio no caminho: -5% de vida).' },
  fenda: { p: '* Uma fenda na neve, larga demais para pular sem pensar. A ponte de gelo do outro lado parece fina.', ops: [
    { curto: 'Pular', txt: 'Tomar distância e pular.', teste: { pericia: 'atletismo', cd: 14, so: ['bau', 'rita', 'tiago'] } },
    { curto: 'Dobrar o espaço', txt: 'Encurtar a fenda com o Vão.', teste: { pericia: 'arcanismo', cd: 13, so: ['bau'] } }], ok: '* Todo mundo do outro lado. A fenda fica para trás, resmungando vento.', falha: '* Um escorregão, uma mão que segura no último segundo, um susto que ninguém vai esquecer.', volta: 'Procurar outro ponto mais estreito (-5% de vida).' },
  nevasca: { p: '* A nevasca fecha o mundo. Branco para todo lado. Dá para seguir, se ninguém se perder.', ops: [
    { curto: 'Aguentar firme', txt: 'Seguir em fila, cada um segurando o de trás.', teste: { pericia: 'vigor', cd: 13 } },
    { curto: 'Achar o rumo', txt: 'Achar o rumo pelo vento.', teste: { pericia: 'intuicao', cd: 13 } }], ok: '* A nevasca passa por cima de vocês e vai embora. Ninguém se perdeu.', falha: '* Uma hora andando em círculo. Os dedos não sentem mais nada.', volta: 'Esperar a nevasca abrir (-5% de vida).' },
  engrenagem: { p: '* O caminho passa ENTRE duas engrenagens do tamanho de uma casa, girando. Há uma janela. Pequena.', ops: [
    { curto: 'Passar no tempo', txt: 'Contar os dentes e passar na janela.', teste: { pericia: 'acrobacia', cd: 14 } },
    { curto: 'Travar a engrenagem', txt: 'Segurar a engrenagem na força.', teste: { pericia: 'atletismo', cd: 15, so: ['bau', 'rita', 'tiago'] } }], ok: '* Clic, clic, clic, e todo mundo do outro lado, inteiro.', falha: '* Um dente pega a ponta de uma capa, de uma bota, de uma tampa. Dói. A areia escorre.', volta: 'Esperar a engrenagem parar sozinha (-1 de areia).' },
  escada: { p: '* Uma escada em caracol que GIRA. Cada degrau leva para um andar diferente cada vez que se olha.', ops: [
    { curto: 'Ler o giro', txt: 'Achar o ritmo da escada.', teste: { pericia: 'percepcao', cd: 13 } },
    { curto: 'Ler o relógio', txt: 'Entender a magia do mecanismo.', teste: { pericia: 'arcanismo', cd: 12 } }], ok: '* Degrau certo, andar certo. A escada até parece decepcionada.', falha: '* Três andares para cima, dois para baixo, um para o lado. Tonturas e tempo perdido.', volta: 'Descer degrau por degrau, devagar (-1 de areia).' },
  vapor: { p: '* Um cano estourado solta vapor quente no corredor, em jatos.', ops: [
    { curto: 'Atravessar rápido', txt: 'Passar entre um jato e outro.', teste: { pericia: 'acrobacia', cd: 12 } },
    { curto: 'Aguentar', txt: 'Atravessar aguentando o calor.', teste: { pericia: 'vigor', cd: 13 } }], ok: '* Do outro lado, meio cozido, mas inteiro.', falha: '* O jato pega em cheio. A pele arde e a areia escorre.', volta: 'Achar o registro e fechar o cano (-1 de areia).' },
  rocha: { p: '* As pedras da costa estão cobertas de limo. Uma queda aqui é uma queda no mar.', ops: [
    { curto: 'Pular de pedra em pedra', txt: 'Confiar nos pés.', teste: { pericia: 'acrobacia', cd: 13 } },
    { curto: 'Achar o caminho seco', txt: 'Ler as pedras secas.', teste: { pericia: 'percepcao', cd: 13 } }], ok: '* Nenhuma queda. O mar fica olhando, frustrado.', falha: '* Um escorregão, joelho ralado, sal na ferida.', volta: 'Ir pela areia funda (-5% de vida).' },
  onda: { p: '* Uma onda enorme se arma lá fora. O caminho é estreito, entre o paredão e o mar.', ops: [
    { curto: 'Segurar no paredão', txt: 'Agarrar a rocha e aguentar a onda.', teste: { pericia: 'atletismo', cd: 13 } },
    { curto: 'Correr antes', txt: 'Passar antes que ela quebre.', teste: { pericia: 'acrobacia', cd: 14 } }], ok: '* A onda quebra atrás de vocês. Só a espuma alcança.', falha: '* A onda pega todo mundo. Sal, areia e a Rita xingando em três línguas.', volta: 'Esperar a maré baixar (-5% de vida).' },
  neblina: { p: '* Neblina salgada. O farol apagado não ajuda. Alguma coisa range lá na frente.', ops: [
    { curto: 'Escutar', txt: 'Guiar-se pelo som das ondas.', teste: { pericia: 'percepcao', cd: 13 } },
    { curto: 'Sentir o Vão', txt: 'Sentir o espaço em volta.', teste: { pericia: 'arcanismo', cd: 13, so: ['bau'] } }], ok: '* Pelo som, pelo cheiro, pelo Vão: vocês acham o caminho.', falha: '* Vocês dão de cara com uma rocha. Literalmente. O baú pede desculpas para a rocha.', volta: 'Andar colado na água (-5% de vida).' }
};
const TRECHO7 = {
  passo: { st: () => trav3(), nos: { a2: 'gelo', c2: 'fenda', a3: 'nevasca', c4: 'gelo' } },
  cisterna: { st: () => cis5(), areia: true, nos: { a2: 'engrenagem', b2: 'escada', c2: 'vapor', a4: 'engrenagem' } },
  costa: { st: () => rota6(COSTA6), nos: { a2: 'rocha', b2: 'onda', d1: 'neblina', e1: 'rocha' } }
};
function perdePV7(S, f) { for (const m of partyPadrao3()) { const v = S.pv[m.id] != null ? S.pv[m.id] : m.mhp; S.pv[m.id] = Math.max(1, Math.round(v - m.mhp * f)); } }
function ganhaPV7(S, f) { for (const m of partyPadrao3()) { const v = S.pv[m.id] != null ? S.pv[m.id] : m.mhp; S.pv[m.id] = Math.min(m.mhp, Math.round(v + m.mhp * f)); } }
async function trecho7(rota, id) {
  const R = TRECHO7[rota]; if (!R) return; const k = R.nos[id]; if (!k) return; const S = R.st(); S.d20 = S.d20 || {}; if (S.d20[id]) return;
  const H = HAZ7[k];
  if (!G.flags.tutTrecho7) { G.flags.tutTrecho7 = true; await say('[Trecho com d20: o caminho pede um teste. Sempre tem um jeito sem dado, que cobra um pouco. Crítico vira atalho.]', 'sis'); }
  const r = await escolhaD20(H.p, H.ops.concat([{ curto: 'Sem arriscar', txt: H.volta }]), 'n');
  if (!r.r) { S.d20[id] = 'volta'; if (R.areia) S.areia = Math.max(0, (S.areia || 0) - 1); else perdePV7(S, 0.05); salvar3(); return; }
  if (r.r.ok) { S.d20[id] = 'ok'; await say(H.ok); if (r.r.crit) { if (R.areia) { S.areia = (S.areia || 0) + 1; await say('[Crítico: um atalho. +1 de areia.]', 'sis'); } else { ganhaPV7(S, 0.1); await say('[Crítico: um atalho, e um fôlego. +10% de vida.]', 'sis'); } } }
  else { S.d20[id] = 'falhou'; await say(H.falha); perdePV7(S, 0.15); if (R.areia) S.areia = Math.max(0, (S.areia || 0) - 1); sfx('hit'); await say('[O grupo perdeu 15% da vida' + (R.areia ? ' e 1 de areia' : '') + '.]', 'sis'); }
  salvar3();
}
// o d20 desenhado nos trechos que ainda não foram feitos
function marcaTrecho7(x, y, t, feito) {
  if (feito) { bx.globalAlpha = 0.45; desenhaD20(x, y, 5, null, '#8a8070', 0, 0); bx.globalAlpha = 1; return; }
  const b = Math.sin(t / 10) * 1.2; desenhaD20(x, y + b, 5, null, '#ffd890', 0, 0.3 + 0.2 * Math.sin(t / 8));
}
{ const _dt = desenhaTrav3; desenhaTrav3 = function (t) { _dt.apply(this, arguments); try { const S = trav3(), N = TRAV4.nos; for (const [id, k] of Object.entries(TRECHO7.passo.nos)) { const n = N[id]; if (!n) continue; const x = W / 2 + (n.x - 120) * Math.min(1.45, (W - 20) / 230); marcaTrecho7(x - 12, n.y - 12, t, (S.d20 || {})[id]); } } catch (e) { } }; }
{ const _dc = desenhaCis5; desenhaCis5 = function (t) { _dc.apply(this, arguments); try { const S = cis5(), N = CIS5.nos; for (const [id] of Object.entries(TRECHO7.cisterna.nos)) { const n = N[id]; if (!n) continue; const x = W / 2 + (n.x - 120) * Math.min(1.45, (W - 20) / 230); marcaTrecho7(x - 13, n.y - 13, t, (S.d20 || {})[id]); } } catch (e) { } }; }
{ const _dr = desenhaRota6; desenhaRota6 = function (R, t) { _dr.apply(this, arguments); try { if (R !== COSTA6) return; const S = rota6(R), N = R.nos; for (const [id] of Object.entries(TRECHO7.costa.nos)) { const n = N[id]; if (!n) continue; marcaTrecho7(n.x * W - 12, 26 + n.y * 170 - 12, t, (S.d20 || {})[id]); } } catch (e) { } }; }

// ---------- 2) os IMPREVISTOS do vale ----------
const IMPREV7 = {
  poco: { nm: 'O balde caiu no poço', p: '* A Dona Zélia olha para dentro do poço, mão na cintura. O balde caiu. Lá no fundo, boiando, debochado.', ops: [
    { curto: 'Descer pela corda', txt: 'Descer e subir com o balde.', teste: { pericia: 'atletismo', cd: 12 } }, { curto: 'Pescar com a tampa', txt: 'Abaixar a tampa e "morder" o balde.', teste: { pericia: 'acrobacia', cd: 13, so: ['bau'] } }],
    ok: '* Balde de volta. A Dona Zélia dá um beijo na tampa e uma moeda de gorjeta. Duas.', premio: () => ({ cobre: 15 }) },
  varal: { nm: 'A roupa voou', p: '* O vento levou um lençol do varal para o alto de uma árvore. Ele balança lá em cima como uma bandeira de rendição.', ops: [
    { curto: 'Subir na árvore', txt: 'Subir e soltar o lençol.', teste: { pericia: 'acrobacia', cd: 12 } }, { curto: 'Sacudir a árvore', txt: 'Sacudir o tronco até cair.', teste: { pericia: 'atletismo', cd: 13 } }],
    ok: '* O lençol desce dobrado (mais ou menos). A Dona Zélia jura que vai costurar uma tampinha nele em sua homenagem.', premio: () => ({ insp: 1 }) },
  forja: { nm: 'Queda de braço com a Rita', p: '* A Rita está de cotovelo na bigorna, sorrindo daquele jeito. "Uma queda de braço. Quem perder lixa as lâminas."', ops: [
    { curto: 'Aceitar', txt: 'Queda de braço com a Rita.', teste: { pericia: 'atletismo', cd: 15, so: ['bau'] } }, { curto: 'Distrair e ganhar', txt: '"Olha o Tiago ali!"', teste: { pericia: 'enganacao', cd: 13, so: ['bau'] } }],
    ok: '* A mão dela vai para a bigorna. Ela olha para a própria mão, depois para você. "De novo amanhã." [Ela vai treinar mais pesado: +1 Inspiração.]', premio: () => ({ insp: 1 }) },
  obras: { nm: 'A viga torta', p: '* O Zacarias coça a cabeça na frente de uma viga. "Ela está torta. Ou eu estou torto. Um de nós dois está."', ops: [
    { curto: 'Olhar bem', txt: 'Achar o que está torto.', teste: { pericia: 'percepcao', cd: 13 } }, { curto: 'Endireitar na força', txt: 'Endireitar a viga.', teste: { pericia: 'atletismo', cd: 14, so: ['bau', 'rita', 'tiago'] } }],
    ok: '* A viga estava torta. O Zacarias, aliviado, dá de presente a madeira que sobrou.', premio: () => ({ mat: ['madeira', 2] }) },
  fogueira: { nm: 'Uma história para as crianças', p: '* As crianças do vale cercam você na fogueira. "Conta a do Farol! Conta a do Farol de novo!"', ops: [
    { curto: 'Contar bem contado', txt: 'Contar com voz e com efeitos.', teste: { pericia: 'persuasao', cd: 12 } }, { curto: 'Contar com dentes', txt: 'Contar abrindo a tampa nas partes de susto.', teste: { pericia: 'intimidacao', cd: 12 } }],
    ok: '* Gritos, risadas, um menino que esconde a cara no casaco da mãe. Amanhã todo mundo vai contar do jeito que você contou.', premio: () => ({ insp: 1 }) },
  cozinha: { nm: 'O caldeirão do Afonso', p: '* O Seu Afonso está desesperado: a sopa do almoço ficou sem gosto e ele não sabe o que falta.', ops: [
    { curto: 'Provar e dizer', txt: 'Provar e adivinhar o que falta.', teste: { pericia: 'intuicao', cd: 13 } }, { curto: 'Engolir e analisar', txt: 'Engolir uma concha e deixar o Vão "ler".', teste: { pericia: 'arcanismo', cd: 12, so: ['bau'] } }],
    ok: '* "SAL E PACIÊNCIA". O Afonso aponta a colher para o céu. A sopa fica uma maravilha, e sobra um pote para levar.', premio: () => ({ cobre: 10, insp: 1 }) },
  mesa: { nm: 'A briga da mesa', p: '* Dois moradores discutem na mesa comprida sobre quem senta perto da janela. O tom está subindo.', ops: [
    { curto: 'Acalmar', txt: 'Conversar com os dois.', teste: { pericia: 'persuasao', cd: 13 } }, { curto: 'Ler quem tem razão', txt: 'Perceber o que é de verdade a briga.', teste: { pericia: 'intuicao', cd: 12 } }],
    ok: '* No fim, a briga era sobre um empréstimo de panela. Resolvido. Os dois juntam uns cobres para "o chefe que resolve tudo".', premio: () => ({ cobre: 20 }) }
};
function dia7() { return typeof dia5 === 'function' ? dia5() : Math.floor(hora3() / 1440); }
function imprevHoje7() {
  const d = dia7(), F = G.flags; if (!F.c2Init3) return {};
  if (!F.imprev7 || F.imprev7.dia !== d) {
    const presentes = Object.keys(IMPREV7).filter(k => (VMG.objs || []).some(o => o.k === k)); const L = presentes.slice(); const esc = [];
    let s = d * 7919 + 17; while (esc.length < 2 && L.length) { s = (s * 1103515245 + 12345) >>> 0; esc.push(L.splice(s % L.length, 1)[0]); }
    F.imprev7 = { dia: d, ks: esc, feitos: [] };
  }
  const R = {}; for (const k of F.imprev7.ks) if (!F.imprev7.feitos.includes(k)) R[k] = true; return R;
}
async function imprevisto7(k) {
  const I = IMPREV7[k], F = G.flags;
  if (!F.tutImprev7) { F.tutImprev7 = true; await say('[Imprevisto do dia: o d20 em cima de um lugar do vale. Resolve no dado; o prêmio é pequeno, mas às vezes é INSPIRAÇÃO, que deixa rolar de novo um teste que falhou.]', 'sis'); }
  const r = await escolhaD20(I.p, I.ops.concat([{ curto: 'Hoje não', txt: '(Deixar para outra pessoa.)' }]), 'n');
  F.imprev7.feitos.push(k);
  if (!r.r) { await say('* Alguém do vale resolve do jeito dele. Demora, mas resolve.'); return; }
  if (!r.r.ok) { await say(['* Não deu. Mas todo mundo riu, e isso também conta.', '* Não deu. Amanhã tem outro dia, e outro imprevisto.'][Math.floor(Math.random() * 2)]); return; }
  await say(I.ok); const P = I.premio(), M = r.r.crit ? 2 : 1, L = [];
  if (P.cobre) { G.cobres3 = (G.cobres3 || 0) + P.cobre * M; L.push('+' + P.cobre * M + ' cobres'); }
  if (P.insp) { G.inspira3 = (G.inspira3 || 0) + P.insp; L.push('+' + P.insp + ' Inspiração'); }
  if (P.mat) { const V3 = vila3(); V3.mat[P.mat[0]] = (V3.mat[P.mat[0]] || 0) + P.mat[1] * M; L.push('+' + P.mat[1] * M + ' ' + MAT3[P.mat[0]].nm.toLowerCase()); }
  sfx('item'); if (L.length) await say('[' + L.join(', ') + (r.r.crit ? ' (crítico: em dobro)' : '') + '.]', 'sis');
  salvar3();
}
{ const _vu7i = vmUsar; vmUsar = async function (o) { if (o && imprevHoje7()[o.k]) return imprevisto7(o.k); return _vu7i.apply(this, arguments); }; }
// o d20 em cima do lugar, no mapa do vale (e na dica de baixo)
{ const _vd7i = vmDesenha; vmDesenha = function (t) {
  const r = _vd7i.apply(this, arguments);
  if (!VMG.objs || UI.top()) return r; const H7 = imprevHoje7(), [cx, cy] = VM.cam;
  for (const o of VMG.objs) if (H7[o.k]) { const x = o.x * 16 + o.w * 8 - cx, y = o.y * 16 - 14 - cy + Math.sin(t / 10) * 1.5; if (x < -10 || x > W + 10) continue; desenhaD20(x, y, 6, null, '#ffd890', 0, 0.3 + 0.2 * Math.sin(t / 8)); }
  return r;
}; }
// no Mapa do menu: os imprevistos do dia também aparecem
if (typeof DESC_LUG7 !== 'undefined') { const _dl7 = descLugar7; descLugar7 = function (o) { const s = _dl7.apply(this, arguments); return o && imprevHoje7()[o.k] ? s + ' HOJE: ' + IMPREV7[o.k].nm + ' (d20).' : s; }; }
