// ================= T4 v22: AS CRIATURAS NA T4 (pergunta do usuário: "as criaturas continuam capturáveis nessa T4?") =================
// Antes: só 3 bichos da T4 eram capturáveis (Urso de Geada, Sapo-Gigante, Salamandra), e os números deles vinham crus do
// inimigo (um Urso solto batia 8.000 num lobo: quebrava a luta), enquanto as criaturas da T3 batiam ~100 (inúteis no nível 100).
// Agora:
// 1) CAPTURÁVEIS NA T4 (Engolir com o alvo a 40% ou menos): Lobo da Patrulha, Urso de Geada, Javali Pardo, Sapo-Gigante,
//    Salamandra de Lava, Sombra do Vão, Vulto de Areia. Gente (batedor, desertor, besteiro, caçador), prendidos e chefes não.
// 2) TODA criatura solta na T4 CRESCE COM O BAÚ (como os guardados): vida, ataque e defesa saem de uma fatia do baú daquela
//    luta (bichos da T4 0,8; os da T3 0,6), crescendo com o nível da criatura (até o nível 30) e com Batizar (+30%) e a
//    Coleira de Domador (+20%). O papel (força ou magia) vem do bicho.
// 3) Cada bicho novo tem 2 GOLPES PRÓPRIOS (menu Técnicas dele) e o papel na ficha do Inventário Vivo.
for (const k of ['loboP4', 'ursoG4', 'javaliP4', 'sapoG4', 'salamandra4', 'sombraV4', 'vultoAreia4']) if (INIM3[k]) INIM3[k].cap = true;
Object.assign(PAPEL_CRIA3, { loboP4: 'Gelo e matilha: lentidão e Grito', ursoG4: 'Tanque: derruba e protege', javaliP4: 'Empurra e enfraquece', sapoG4: 'CURA com lodo', salamandra4: 'Fogo: queima e protege do golpe', sombraV4: 'Controle: sono e some', vultoAreia4: 'Areia: tontura e lentidão em volta' });
const vivosC4 = l => AR.u.filter(o => o.hp > 0 && (l === 'e' ? o.lado === 'e' : o.lado === 'p'));
Object.assign(TEC3, {
  c4_mordida: { quem: 'loboP4', cria: true, nm: 'Mordida Gelada', ac: 3, pm: 0, rec: 0, alc: [1, 1], alvo: 'ini', d: 'x1,1 e LENTO por 2 rodadas (50%).', run: async (u, o) => { await golpe(u, o, 1.1); if (o.hp > 0) aplicarEst3(o, 'lento', 2, 50); } },
  c4_uivo: { quem: 'loboP4', cria: true, nm: 'Uivo da Matilha', ac: 2, pm: 0, rec: 3, alvo: 'si', d: 'Todo aliado a até 2 casas ganha GRITO (+20% de dano) por 2 rodadas.', run: async u => { for (const o of vivosC4('p').filter(o => ad(o, u) <= 2)) aplicarEst3(o, 'grito', 2, 100, true); sfx('crit'); falaArena(u.nome + ' uiva. A matilha agora é vocês.'); } },
  c4_patada: { quem: 'ursoG4', cria: true, nm: 'Patada', ac: 4, pm: 0, rec: 0, alc: [1, 1], alvo: 'ini', d: 'x1,35 e pode DERRUBAR (30%).', run: async (u, o) => { await golpe(u, o, 1.35); if (o.hp > 0) aplicarEst3(o, 'caido', 1, 30); shake(4); } },
  c4_pelagem: { quem: 'ursoG4', cria: true, nm: 'Pelagem de Inverno', ac: 2, pm: 0, rec: 2, alvo: 'si', d: 'GUARDA em si e VELA nos aliados colados.', run: async u => { u.st.guarda = 1; for (const o of vivosC4('p').filter(o => o !== u && ad(o, u) <= 1)) aplicarEst3(o, 'vela', 1, 100, true); sfx('guard'); } },
  c4_investida: { quem: 'javaliP4', cria: true, nm: 'Investida', ac: 3, pm: 0, rec: 0, alc: [1, 1], alvo: 'ini', d: 'x1,2 e FRACO (40%).', run: async (u, o) => { await golpe(u, o, 1.2); if (o.hp > 0) aplicarEst3(o, 'fraco', 1, 40); } },
  c4_espinho: { quem: 'javaliP4', cria: true, nm: 'Eriçar', ac: 2, pm: 0, rec: 2, alvo: 'si', d: 'GUARDA e Passo Ligeiro em si.', run: async u => { u.st.guarda = 1; aplicarEst3(u, 'esquiva', 1, 100, true); sfx('guard'); } },
  c4_lingua: { quem: 'sapoG4', cria: true, nm: 'Língua', ac: 2, pm: 0, rec: 0, alc: [1, 3], alvo: 'ini', d: 'x0,9 (mágico) a até 3 casas, e MOLHADO.', run: async (u, o) => { await golpe(u, o, 0.9, true); if (o.hp > 0) aplicarEst3(o, 'molhado', 2, 100, true); } },
  c4_lodo: { quem: 'sapoG4', cria: true, nm: 'Lodo que Cura', ac: 3, pm: 0, rec: 1, alc: [1, 3], alvo: 'ali', d: 'Cura 20% da vida de um aliado e tira o fogo.', run: async (u, o) => { const h = Math.round(o.mhp * 0.2); o.hp = Math.min(o.mhp, o.hp + h); o.st.queimando = 0; num(o, '+' + h, '#8aff9a'); sfx('heal'); } },
  c4_lava: { quem: 'salamandra4', cria: true, nm: 'Cuspe de Lava', ac: 3, pm: 0, rec: 0, alc: [1, 3], alvo: 'ini', d: 'x1,1 (mágico) a até 3 casas, e QUEIMANDO (60%).', run: async (u, o) => { await golpe(u, o, 1.1, true); if (o.hp > 0) aplicarEst3(o, 'queimando', 2, 60); } },
  c4_brasa: { quem: 'salamandra4', cria: true, nm: 'Pele de Brasa', ac: 2, pm: 0, rec: 2, alc: [0, 2], alvo: 'ali', d: 'VELA em um aliado (o próximo golpe sai pela metade).', run: async (u, o) => { aplicarEst3(o, 'vela', 1, 100, true); num(o, 'VELA', '#ffb040'); sfx('heal'); } },
  c4_abraco: { quem: 'sombraV4', cria: true, nm: 'Abraço do Vão', ac: 3, pm: 0, rec: 0, alc: [1, 2], alvo: 'ini', d: 'x1,0 (mágico) e SONO (35%).', run: async (u, o) => { await golpe(u, o, 1.0, true); if (o.hp > 0) aplicarEst3(o, 'sono', 1, 35); } },
  c4_sumir: { quem: 'sombraV4', cria: true, nm: 'Sumir no Escuro', ac: 1, pm: 0, rec: 2, alvo: 'si', d: 'Passo Ligeiro: o próximo golpe nele pode errar.', run: async u => { aplicarEst3(u, 'esquiva', 1, 100, true); sfx('rune'); } },
  c4_olhos: { quem: 'vultoAreia4', cria: true, nm: 'Areia nos Olhos', ac: 3, pm: 0, rec: 0, alc: [1, 3], alvo: 'ini', d: 'x0,9 (mágico) e TONTO (40%).', run: async (u, o) => { await golpe(u, o, 0.9, true); if (o.hp > 0) aplicarEst3(o, 'tonto', 1, 40); } },
  c4_duna: { quem: 'vultoAreia4', cria: true, nm: 'Redemoinho', ac: 4, pm: 0, rec: 2, alvo: 'si', d: 'x0,6 (mágico) em todo inimigo a até 2 casas, e LENTO (50%).', run: async u => { for (const o of vivosC4('e').filter(o => ad(o, u) <= 2)) { await golpe(u, o, 0.6, true, true); if (o.hp > 0) aplicarEst3(o, 'lento', 1, 50); } } }
});
function cresceCria4(inv, c, u) {
  const B = AR.u.find(o => o.id === 'bau' && o.lado === 'p') || u; if (!B || !inv) return;
  const b = INIM3[c.id] || {}, tier = /4$/.test(c.id) ? 0.8 : 0.6, g = 0.7 + Math.min(c.lv || 1, 30) * 0.01, bat = c.batizado ? 1.3 : 1, dm = (u && u.fx && u.fx.domador) ? 1.2 : 1;
  const top = Math.max(B.atkF || 0, B.atkM || 0), fis = ['sapoG4', 'salamandra4', 'sombraV4', 'vultoAreia4'].includes(c.id) ? false : (b.atkF || 0) >= (b.atkM || 0), f = tier * g * bat * dm, frac = inv.mhp ? inv.hp / inv.mhp : 1;
  inv.mhp = Math.round(B.mhp * f * 1.05); inv.hp = Math.max(1, Math.round(inv.mhp * frac));
  inv.atkF = Math.round(top * f * 1.05 * (fis ? 1 : 0.5)); inv.atkM = Math.round(top * f * 1.05 * (fis ? 0.5 : 1));
  inv.defF = Math.round((B.defF || 0) * tier * 1.1); inv.defM = Math.round((B.defM || 0) * tier * 1.1); inv.ten = Math.max(inv.ten || 0, Math.round((B.ten || 0) * 0.8)); inv.lv = Math.max(inv.lv || 1, B.lv || 1);
}
{ const _so4 = soltar; soltar = async function (u) { const antes = new Set(AR.u); const r = await _so4.apply(this, arguments);
  try { for (const o of AR.u) if (!antes.has(o) && o.cria && o.lado === 'p') cresceCria4(o, o.cria, u); } catch (e) { } return r; }; }
