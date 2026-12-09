// ================= TÉCNICAS NOVAS POR NÍVEL (pedido: "os outros personagens ganham mais habilidades quando sobem de nível,
// certo?"). Antes, NÃO: o grupo chega na T3 no nível ~37 e todas as técnicas por nível iam só até o 27 (já vinham da T2);
// o Tiago tinha tudo no nível 1. Agora cada um aprende uma técnica nova nos níveis 40, 45, 50 e 55, e a tela de vitória
// avisa ("Aprendeu: ..."). Custos no mesmo esquema de cada um: Lume e Rita gastam PM, o Tiago gasta Tensão.
const pertoAli9 = (u, r) => AR.u.filter(o => o.lado === u.lado && o.hp > 0 && ad(o, u) <= r);
const pertoIni9 = (u, r) => AR.u.filter(o => o.lado !== u.lado && o.hp > 0 && ad(o, u) <= r);
const cura9 = (o, f) => { const h = Math.round(o.mhp * f); o.hp = Math.min(o.mhp, o.hp + h); num(o, '+' + h, '#8aff9a'); };
const ESTRUINS9 = ['queimando', 'lento', 'congelado', 'tonto', 'sono', 'fraco', 'enraizado', 'quebrado', 'selado', 'caido'];
Object.assign(TEC3, {
  // ---------- LUME (cantigas, PM) ----------
  velaAndarilha: { quem: 'lume', lv: 40, nm: 'Vela Andarilha', ac: 3, pm: 14, alc: [1, 4], alvo: 'ali', d: 'Uma vela que anda junto: o aliado ganha +2 passos agora e uma VELA (metade do próximo golpe).',
    run: async (u, o) => { o.ps = (o.ps || 0) + 2; o.st.vela = 1; num(o, '+2 PASSOS', '#ffd890'); sfx('buff'); luz3(cxu(o), cyu(o) - 10, 18, '#ffd890', 0.5); } },
  refrao: { quem: 'lume', lv: 45, nm: 'Refrão', ac: 4, pm: 20, rec: 2, alvo: 'si', d: 'O verso que volta: cura 12% de todos os aliados a até 3 e tira UM mal de cada um.',
    run: async (u) => { sfx('heal'); for (const o of pertoAli9(u, 3)) { cura9(o, 0.12); const k = ESTRUINS9.find(e => o.st[e]); if (k) { o.st[k] = 0; num(o, 'SEM ' + EST3[k].nm.toUpperCase(), '#c8ffd8'); } } } },
  luzDesmente: { quem: 'lume', lv: 50, nm: 'Luz que Desmente', ac: 4, pm: 18, alc: [2, 5], visao: true, alvo: 'ini', d: 'Luz na cara de quem mente: x1.1 mágico de luz, REVELA o alvo e pode deixar TONTO (45%).',
    run: async (u, o) => { TIPO3 = 'luz'; await golpe(u, o, 1.1, true, true); TIPO3 = 'fisico'; if (o.hp > 0) { o.st.revelado = 99; aplicarEst3(o, 'tonto', 1, 45); } } },
  ultimaCantiga: { quem: 'lume', lv: 55, nm: 'Última Cantiga', ac: 6, pm: 45, rec: 6, alvo: 'si', d: 'A cantiga que acorda até quem caiu: aliados CAÍDOS a até 3 levantam com 25%; os de pé curam 15%.',
    run: async (u) => { sfx('heal'); shake(3); for (const o of AR.u) if (o.lado === u.lado && !o.invocada && !o.capturado && ad(o, u) <= 3) { if (o.hp <= 0) { o.hp = Math.round(o.mhp * 0.25); o.st = {}; num(o, 'DE PÉ!', '#ffd890'); if (!AR.fila.includes(o)) AR.fila.push(o); } else cura9(o, 0.15); } } },
  // ---------- RITA (PM) ----------
  muralhaFarol: { quem: 'rita', lv: 40, nm: 'Muralha do Farol', ac: 3, pm: 12, rec: 3, alvo: 'si', d: 'Finca o escudo: VELA nela e em cada aliado colado; inimigos colados podem ficar LENTOS (50%).',
    run: async (u) => { sfx('guard'); u.st.vela = 1; num(u, 'MURALHA', '#e8e0c8'); for (const o of pertoAli9(u, 1)) if (o !== u) { o.st.vela = 1; num(o, 'VELA', '#e8e0c8'); } for (const o of pertoIni9(u, 1)) aplicarEst3(o, 'lento', 2, 50); } },
  arremesso: { quem: 'rita', lv: 45, nm: 'Arremesso da Lança', ac: 4, pm: 14, alc: [2, 4], visao: true, alvo: 'ini', d: 'Joga a lança e puxa de volta pela corda: x1.3 de longe; QUEBRA escudo (2).', brk: 2,
    run: async (u, o) => { await golpe(u, o, 1.3, false, true); } },
  ciranda: { quem: 'rita', lv: 50, nm: 'Ciranda de Aço', ac: 5, pm: 20, rec: 3, alvo: 'si', d: 'Gira com a lança: x0.9 em todo inimigo colado e EMPURRA cada um.',
    run: async (u) => { const L = pertoIni9(u, 1); if (!L.length) falaArena('Ninguém colado.'); for (const o of L) { await golpe(u, o, 0.9); if (o.hp > 0) await empurrar(u, o); } } },
  juramento: { quem: 'rita', lv: 55, nm: 'Juramento do Farol', ac: 4, pm: 22, rec: 5, alvo: 'si', d: 'Ela jura alto: inimigos a até 3 podem ficar FRACOS (60%) e QUEBRADOS (40%); aliados a até 3 curam 8%.',
    run: async (u) => { sfx('buff'); shake(4); for (const o of pertoIni9(u, 3)) { aplicarEst3(o, 'fraco', 2, 60); aplicarEst3(o, 'quebrado', 2, 40); } for (const o of pertoAli9(u, 3)) cura9(o, 0.08); } },
  // ---------- TIAGO (Tensão) ----------
  escolta: { quem: 'tiago', lv: 40, nm: 'Escolta', ac: 2, t: 20, pm: 0, alc: [1, 3], alvo: 'ali', d: 'Troca de lugar com um aliado a até 3 e fica NA FRENTE dele (Interpor, 1 golpe).',
    run: async (u, o) => { if (o === u) return; const x = u.x, y = u.y; u.x = o.x; u.y = o.y; o.x = x; o.y = y; u.st.interpor = Math.max(u.st.interpor || 0, 1); num(u, 'ESCOLTA', '#d8e8ff'); sfx('guard'); } },
  grilhao: { quem: 'tiago', lv: 45, nm: 'Grilhão Partido', ac: 4, t: 25, pm: 0, alc: [1, 1], alvo: 'ini', d: 'A corrente que ele usava na Coroa, agora do lado certo: x1.0 e pode deixar ENRAIZADO (60%).',
    run: async (u, o) => { await golpe(u, o, 1.0); if (o.hp > 0) aplicarEst3(o, 'enraizado', 1, 60); } },
  numeroNenhum: { quem: 'tiago', lv: 50, nm: 'Número Nenhum', ac: 3, t: 35, pm: 0, rec: 4, alvo: 'si', d: 'Ele não é mais número: tira os próprios males, cura 20% e fica NA FRENTE (Interpor, 2 golpes).',
    run: async (u) => { for (const k of ESTRUINS9) u.st[k] = 0; cura9(u, 0.2); u.st.interpor = 2; num(u, 'SÓ TIAGO', '#d8e8ff'); sfx('buff'); } },
  cargaTrinta: { quem: 'tiago', lv: 55, nm: 'Carga do Trinta', ac: 5, t: 50, pm: 0, rec: 5, alc: [1, 1], alvo: 'ini', brk: 3, d: 'Tudo o que sobrou do herói, de uma vez: x2.0 e QUEBRA escudo (3).',
    run: async (u, o) => { shake(5); await golpe(u, o, 2.0); } }
});
// a Lume: as novas entram nos grupos do menu dela
try { GRUPOS_L7[0].ks.push('refrao', 'ultimaCantiga'); GRUPOS_L7[1].ks.push('velaAndarilha'); GRUPOS_L7[2].ks.push('luzDesmente'); } catch (e) { }

// ---------- o aviso na vitória ----------
const NOVAS9 = ['velaAndarilha', 'refrao', 'luzDesmente', 'ultimaCantiga', 'muralhaFarol', 'arremesso', 'ciranda', 'juramento', 'escolta', 'grilhao', 'numeroNenhum', 'cargaTrinta'];
{ const _vt9 = vitoria3; vitoria3 = async function (A) {
  const antes = {}; for (const m of G.grupo3 || []) antes[m.id] = m.lv;
  const r = await _vt9.apply(this, arguments);
  try { for (const m of G.grupo3 || []) { const a = antes[m.id]; if (a == null || m.lv <= a) continue;
    const nv = NOVAS9.filter(k => TEC3[k].quem === m.id && TEC3[k].lv > a && TEC3[k].lv <= m.lv);
    for (const k of nv) { sfx('rune'); await say('* ' + m.nome + ' chegou ao nível ' + TEC3[k].lv + ' e aprendeu: {y}' + TEC3[k].nm + '{/}. ' + TEC3[k].d); } } } catch (e) { }
  return r; }; }
