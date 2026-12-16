// ================= T3 v44: TÉCNICAS DA SENTINELA E DA CARROÇA-MÍMICA (como criaturas) =================
// Pergunta do usuário (print do golem "Aquiles" só com Mordida/Guarda): "o golem está sem técnica nenhuma, é assim mesmo?"
// Não era: as duas espécies que passaram a caber na v41 não tinham golpes de criatura. Agora: 2 técnicas + 1 de BATIZADA.
Object.assign(PAPEL_CRIA3, { sentinela: 'Tanque de bronze: racha armadura, segura o tempo', imitador: 'Mímico: prende, finge de móvel e atropela' });
Object.assign(TEC3, {
  // SENTINELA DE BRONZE
  c_punhoBronze: { quem: 'sentinela', cria: true, nm: 'Punho de Bronze', ac: 3, pm: 0, rec: 1, alc: [1, 1], alvo: 'ini', d: 'Soco pesado: x1,2 e QUEBRADO (45%).',
    run: async (u, o) => { await golpe(u, o, 1.2); if (o.hp > 0) aplicarEst3(o, 'quebrado', 2, 45); } },
  c_tiqueGuarda: { quem: 'sentinela', cria: true, nm: 'Tique-Taque', ac: 2, pm: 0, rec: 3, alvo: 'si', d: 'O relógio do peito trava: GUARDA, CONTRAGOLPE por 2, e aliados colados ganham VELA.',
    run: async (u) => { u.st.guardaPost = 1; aplicarEst3(u, 'contra', 2, 100); for (const q of AR.u) if (q !== u && q.lado === 'p' && q.hp > 0 && ad(q, u) <= 1) aplicarEst3(q, 'vela', 1, 100, true); sfx('guard'); falaArena('Tique... taque.'); } },
  c_horaCerta: { quem: 'sentinela', cria: true, batiz: true, nm: 'A Hora Certa', ac: 4, pm: 0, rec: 3, alvo: 'si', d: 'BATIZADO: o ponteiro gira para trás. Inimigos a até 2: x0,7 e LENTO; aliados a até 2 curam 8%.',
    run: async (u) => { for (const q of AR.u.slice()) { if (q.hp <= 0 || ad(q, u) > 2) continue;
      if (q.lado === 'e') { await golpe(u, q, 0.7, false, true); if (q.hp > 0) aplicarEst3(q, 'lento', 2, 80); }
      else if (q.lado === 'p') { const c = Math.round(q.mhp * 0.08); q.hp = Math.min(q.mhp, q.hp + c); num(q, '+' + c, '#6aff8a'); } }
      sfx('rune'); falaArena('Os ponteiros voltam um minuto.'); } },
  // CARROÇA-MÍMICA
  c_dentada: { quem: 'imitador', cria: true, nm: 'Tampa que Morde', ac: 3, pm: 0, rec: 1, alc: [1, 1], alvo: 'ini', d: 'x1,1 e ENRAIZADO (40%): a tampa não solta.',
    run: async (u, o) => { await golpe(u, o, 1.1); if (o.hp > 0) aplicarEst3(o, 'enraizado', 1, 40); } },
  c_fingirMovel: { quem: 'imitador', cria: true, nm: 'Fingir de Móvel', ac: 2, pm: 0, rec: 3, alvo: 'si', d: 'Vira uma carroça qualquer: GUARDA e CONTRAGOLPE por 2; o próximo inimigo que encostar fica TONTO (50%).',
    run: async (u) => { u.st.guardaPost = 1; aplicarEst3(u, 'contra', 2, 100); for (const q of AR.u) if (q.lado === 'e' && q.hp > 0 && ad(q, u) <= 1) aplicarEst3(q, 'tonto', 1, 50); sfx('guard'); falaArena('...É só uma carroça. Juro.'); } },
  c_atropelo: { quem: 'imitador', cria: true, batiz: true, nm: 'Estrada Abaixo', ac: 4, pm: 0, rec: 3, alc: [2, 4], reta: true, alvo: 'ini', d: 'BATIZADO: dispara em linha e atropela: x1,3 e DERRUBA.',
    run: async (u, o) => { const dx = Math.sign(o.x - u.x), dy = Math.sign(o.y - u.y); while (ad(u, o) > 1 && andavel(u.x + dx, u.y + dy) && !unidadeEm(u.x + dx, u.y + dy)) { u.x += dx; u.y += dy; await wait(3); } await golpe(u, o, 1.3); if (o.hp > 0) aplicarEst3(o, 'caido', 1, 100); } }
});
