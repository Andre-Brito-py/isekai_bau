// ================= T3 v19: A VOZ DE SISTEMA DA MOÇA DE ÂMBAR =================
// Pedido: "as falas dela não se parecem com o Grande Sábio... ela precisa de mais momentos como o batismo, por exemplo:
// 'Utilizando habilidade Avaliar para realizar análise... Análise completa, deseja realizar procedimento?'".
// A moça continua com a personalidade dela (ciúme formal, humor seco), mas agora tem um MODO DE SISTEMA em momentos-chave,
// marcado com Aviso:, Resposta:, Pergunta:, Registro:, Proposta:, Habilidade X: (em amarelo)
//  - AVALIAR: "Utilizando a habilidade Avaliar... Análise concluída." + no painel, uma linha de PROPOSTA (o que fazer).
//  - COMEÇO DE LUTA DIFÍCIL: análise do campo (quantos, ameaça, proposta).
//  - ALVO CAPTURÁVEL: "Condições de captura cumpridas. Deseja executar Engolir?" (aviso, 1 vez por alvo).
//  - ENGOLIR: "Indivíduo registrado no inventário vivo."
//  - BATIZAR: procedimento completo (análise do indivíduo, pergunta de confirmação, conclusão, evolução).
//  - GUARDADO: "Confirmado. Abrindo o Vão. Invocação de Guardado em execução."
//  - O DRAGÃO CRESCE: "Condições de evolução do indivíduo cumpridas. Iniciando o procedimento..."
//  - NÍVEL: "Aviso: nível aumentado." (na vitória, uma linha).
const sis19 = (tipo, txt) => say('[{y}' + tipo + ':{/} ' + txt + ']', 'sis');
const sisB19 = (tipo, txt, k, cd) => { if (typeof falaMoca6 === 'function') falaMoca6(tipo + ': ' + txt, k, cd || 600); };
// ---------- AVALIAR ----------
let AVAL19 = false;
{ const _an19 = analisar3; analisar3 = async function (u) { AVAL19 = true; try { return await _an19.apply(this, arguments); } finally { AVAL19 = false; } }; }
function proposta19(o) {
  if (!o || o.lado !== 'e') return o && o.hp / o.mhp < 0.35 ? 'curar ' + o.nome + ' antes da próxima vez dos inimigos.' : 'manter a formação.';
  const I = INIM3[o.id] || {};
  if (o.prep && I.mago) return 'ele está escrevendo uma página. Quebrar o escudo dele AGORA cancela o feitiço.';
  if (o.prep) return 'golpe preparado. Sair das casas vermelhas ou quebrar o escudo dele.';
  if (o.id === 'cantora17') return 'ela cura os aliados. Eliminar primeiro.';
  if (I.cap && o.hp <= o.mhp * 0.4) return 'condições de captura cumpridas (vida ≤ 40%). Executar Engolir.';
  const fr = Object.keys(TIPOS3).filter(t => t !== 'fisico' && eFraco3(o, t) && (o.st.revelado || (o.conhece || {})[t]));
  if (fr.length) return 'atacar com ' + fr.map(t => TIPOS3[t]).join(' ou ') + '.';
  if ((o.esc || 0) > 0) return 'quebrar o escudo (' + o.esc + ') para abrir a guarda.';
  if (I.capa17 && typeof oculto17 === 'function' && oculto17(o)) return 'oculto no vidro. Atacar de perto de uma árvore LIMPA.';
  return 'fraquezas desconhecidas. Acertar com elementos diferentes para descobrir.';
}
{ const _pn19 = panel; panel = function (L, o) {
  if (AVAL19 && o && o.title === 'Avaliar' && Array.isArray(L) && L.length && AR) {
    const alvo = AR.u.find(q => String(L[0]).startsWith(q.nome + '   '));
    sisB19('Habilidade Avaliar', 'Analisando ' + (alvo ? alvo.nome : 'o alvo') + '... Análise concluída.', 'av19' + (alvo ? alvo.nome : ''), 30);
    const pw = ((o.w || Math.min(W - 16, 380)) - 44), prop = []; let lin = 'Proposta:'; for (const w of proposta19(alvo).split(' ')) { const nv = lin + ' ' + w; if (lineW(rich(nv)) > pw) { prop.push(lin); lin = '  ' + w; } else lin = nv; } prop.push(lin);
    L = ['Avaliar: análise concluída.', ...L, ...prop];
  }
  return _pn19.call(this, L, o); }; }
// ---------- começo de luta: análise do campo (chefes e lutas grandes) ----------
{ const _a19s = arena3; arena3 = function (cfg) { const p = _a19s.apply(this, arguments);
  try { if (AR && mocaT3 && mocaT3()) { const E = AR.u.filter(u => u.lado === 'e'), boss = E.find(u => INIM3[u.id] && INIM3[u.id].chefe), mag = E.some(u => INIM3[u.id] && INIM3[u.id].mago);
    if (boss || E.length >= 5) (async () => { await wait(70); sisB19('Análise do campo', E.length + ' hostis. Ameaça: ' + (boss ? 'ALTA (' + boss.nome + ')' : 'MÉDIA') + '.' + (mag ? ' Conjuradores detectados.' : '') + ' Proposta: Avaliar antes de agir.', 'campo19', 9999); })(); } } catch (e) { }
  return p; }; }
// ---------- alvo capturável ----------
{ const _dn19 = dano; dano = function (u, d, cor, o) { const r = _dn19.apply(this, arguments);
  try { if (AR && u && u.lado === 'e' && u.hp > 0 && INIM3[u.id] && INIM3[u.id].cap && u.hp <= u.mhp * 0.4 && !u.av19 && G.criaturas && G.criaturas.length < vagasVivo3()) { u.av19 = true; sisB19('Aviso', 'Condições de captura cumpridas: ' + u.nome + ' (vida ≤ 40%). Deseja executar Engolir?', 'cap19' + u.id, 120); } } catch (e) { }
  return r; }; }
{ const _en19 = engolir; engolir = async function (u, o) { const antes = o && o.capturado; await _en19.apply(this, arguments);
  if (o && o.capturado && !antes) sisB19('Registro', 'Indivíduo ' + o.nome + ' registrado no inventário vivo (' + G.criaturas.length + '/' + vagasVivo3() + ').', 'eng19', 60); }; }
// ---------- GUARDADO ----------
for (const k of ['chamarAmp', 'chamarSino']) { const T = TEC3[k]; if (!T) continue; const _r = T.run; T.run = async function (u) { sisB19('Confirmado', 'Abrindo o Vão. Invocação de Guardado em execução: ' + (k === 'chamarAmp' ? (G.flags.nomeAmp3 || 'Ampulheta') : (G.flags.nomeSino11 || 'Sino')) + '.', 'gd19' + k, 60); return _r.apply(this, arguments); }; }
// ---------- BATIZAR: o procedimento ----------
telaBatizar3 = async function () {
  if (!G.criaturas.length) { await sis19('Resposta', 'Nenhum indivíduo no inventário vivo. Procedimento indisponível.'); return; }
  const ops = G.criaturas.map(c => ({ label: (c.batizado ? c.batizado + ' (' + INIM3[c.id].nome + ')' : c.nome), right: 'nv ' + c.lv, d: c.batizado ? 'Já tem nome. PV x1,4, ATQ x1,3. Segue você com mais vontade.' : 'Sem nome ainda.' }));
  const i = await list({ x: -OXW() + Math.max(6, (W - 220) / 2), y: 60, w: 220, title: 'Batizar (' + batizados3() + '/' + vagasNome3() + ' nomes)', items: ops, desc: n => ops[n] && ops[n].d, descY: 200 });
  if (i < 0) return; const c = G.criaturas[i]; if (c.batizado) { await sis19('Resposta', c.batizado + ' já possui um Nome. Um segundo Nome não é possível.'); return; }
  if (batizados3() >= vagasNome3()) { await sis19('Resposta', 'Negado. O Grimório comporta ' + vagasNome3() + ' nomes de criatura agora. Cada nome é um pedaço seu escrito fora de você. (Mais um nome cabe no nível 45 e outro no 60; no máximo 4. Para abrir vaga antes, só libertando um batizado.)'); return; }
  const bau = G.grupo3.find(m => m.id === 'bau'), custo = Math.round((bau.mmp || 100) * 0.06);
  sfx('rune'); await sis19('Habilidade Avaliar', 'Utilizando Avaliar no indivíduo "' + c.nome + '"... Análise concluída. Espécie: ' + INIM3[c.id].nome + '. Nível ' + c.lv + '. Afinidade com o portador: alta. Vagas no Grimório: ' + batizados3() + '/' + vagasNome3() + '.');
  const r = await choose('[{y}Pergunta:{/} Deseja executar o procedimento de NOMEAÇÃO? Custo: PM máximo do baú -' + custo + '. O nome fica escrito no Grimório para sempre.]', ['Sim', 'Não'], 'sis', 1);
  if (r !== 0) { await sis19('Resposta', 'Procedimento cancelado.'); return; }
  let nm = ''; for (let k = 0; k < 3 && !nm; k++) nm = ((await textInput('O nome verdadeiro', '', 12, 'Como ' + c.nome + ' vai se chamar? (até 12 letras)')) || '').trim();
  if (!nm) { await sis19('Resposta', 'Nenhum nome informado. Procedimento cancelado.'); return; }
  await sis19('Confirmado', 'Executando NOMEAÇÃO: "' + nm + '"... Escrevendo no Grimório... Consumindo PM máximo...');
  c.batizado = nm; bau.mmp = Math.max(20, (bau.mmp || 100) - custo); bau.mp = Math.min(bau.mp || 0, bau.mmp);
  sfx('rune'); shake(4);
  await say('* A tampa abre sozinha. Uma linha nova no Grimório, em letra vermelha, escrita por uma mão que é a sua e não é: "' + nm + '".');
  await say('* De dentro, ' + c.nome + ' para de rosnar. Escuta o nome. E responde, do jeito dele.');
  await sis19('Aviso', 'Nomeação concluída. Vínculo registrado. O indivíduo "' + nm + '" iniciou a evolução: PV x1,4, ATQ x1,3, técnica batizada liberada.');
  await say('[...Ele agora é alguém. Não é mais "um ' + INIM3[c.id].nome.toLowerCase() + '". — Valeu cada gota do seu PM. Isso é opinião, não análise.]', 'sis');
};
{ const X = SEDE_EXTRA3.find(q => q.k === 'batizar') || (typeof SEDE_SUB3 !== 'undefined' && SEDE_SUB3.batizar); if (X) X.run = () => telaBatizar3(); }
// ---------- O DRAGÃO CRESCE ----------
{ const _cc19 = cenaCrescer18; cenaCrescer18 = async function () { const m = filhote3(); const para = Math.min(4, (G.flags.dragFase18 || 1) + 1);
  if (m) { const _s = say; let primeiro = true; say = async function (t, w) { const r = await _s.apply(this, arguments); if (primeiro) { primeiro = false; say = _s; await sis19('Aviso', 'O indivíduo "' + m.nome + '" cumpriu as condições de evolução (nível ' + m.lv + '). Iniciando o procedimento: ' + NOME_FASE18[para].toUpperCase() + '...'); } return r; };
    try { return await _cc19.apply(this, arguments); } finally { say = _s; } }
  return _cc19.apply(this, arguments); }; }
// ---------- vitória: nível ----------
{ const _vt19 = vitoria3; vitoria3 = async function (A) { const antes = G.grupo3.map(m => m.lv); const r = await _vt19.apply(this, arguments);
  try { const sub = G.grupo3.filter((m, i) => m.lv > antes[i]); if (sub.length && mocaT3()) await sis19('Aviso', 'Nível aumentado: ' + sub.map(m => m.nome + ' (' + m.lv + ')').join(', ') + '. Atributos atualizados.'); } catch (e) { }
  return r; }; }
