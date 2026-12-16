// ================= O BAÚ DOMADOR, COMPLETO (pedido do usuário: "bem feita e jogável, como a do Osamodas, de Wakfu") =====
// Bíblia: INVOCAÇÕES = só criaturas engolidas; cuidar/treinar (sobem de nível lutando; se caírem vezes demais vão embora;
// coleção no Catálogo); BATIZAR; HABILIDADES EM SINCRONIA (curar, fortalecer, trocar de lugar, ordens, golpes combinados).
// Só a MECÂNICA vem de Wakfu; nomes, criaturas e regras são nossos.
//  - CONTROLE: quantas criaturas em campo ao mesmo tempo. 2; +1 no nível 50; +1 com a Coleira de Domador. O filhote e o
//    Guardado não contam. VAGAS no inventário vivo: 4; 5 no nv 45; 6 no nv 60.
//  - SOLTAR: escolhe QUAL criatura e ONDE (até 2 casas). Vida guardada por luta: recolhida volta com o que tinha (+30%).
//  - CADA ESPÉCIE TEM 2 GOLPES PRÓPRIOS (do que fazia como inimiga) e um 3º quando BATIZADA. Papéis: tanque, empurrar,
//    cura, controle, dano rápido, distância.
//  - SINCRONIA (técnicas do baú, só com criatura em campo): Ordem (ela ataca AGORA), Troca (trocam de lugar), Lamber a
//    Ferida (cura + Tensão), Instigar (Grito + passo), Recolher (volta e cura), Golpe Combinado, Sacrifício.
//  - CUIDAR: caiu na luta = FERIDA (não sai até descansar); 3 quedas seguidas = FOGE. HUMOR (0-3): sobe com vitória e
//    brincadeira; criatura FELIZ (3) entra na luta com Grito. Tela INVENTÁRIO VIVO (ficha, brincar, libertar).
//  - NOVAS CRIATURAS para capturar: Sapo-Bálsamo (cura; Bosque Velho) e Mariposa-do-Sono (controle; Estrada de Auren).

// ---------- regras ----------
function vagasVivo3() { const b = G.grupo3.find(m => m.id === 'bau'), lv = (b && b.lv) || 30; return 4 + (lv >= 45 ? 1 : 0) + (lv >= 60 ? 1 : 0); }
function controle3(u) { const b = u || (AR && AR.u.find(q => q.id === 'bau' && q.lado === 'p')), lv = (b && b.lv) || 30; return 2 + (lv >= 50 ? 1 : 0) + (b && b.fx && b.fx.domador ? 1 : 0); }
const emCampo3 = () => AR ? AR.u.filter(o => o.invocada && !o.guardado && o.hp > 0 && !o.capturado) : [];
const criaNome3 = c => c.batizado || c.nome;
function criaturasLivres3() { const ja = new Set(emCampo3().map(o => o.cria)); return (G.criaturas || []).filter(c => !ja.has(c) && !c.ferido && !(AR && AR.cansadas && AR.cansadas.has(c))); }
function podeSoltar3() { return !!AR && criaturasLivres3().length > 0 && emCampo3().length < controle3(); }

// ---------- SOLTAR (substitui a versão antiga; já inclui Coleira de Domador e Batizar) ----------
soltar = async function (u, x, y, cEsc) {
  const L = criaturasLivres3(); if (!L.length) { falaArena('Nenhuma criatura pronta.'); return; }
  let c = cEsc || L[0];
  if (!cEsc && L.length > 1) { const i = await list({ x: mx3(u), y: 46, w: 150, title: 'Inventário vivo (' + emCampo3().length + '/' + controle3() + ' em campo)', items: L.map(c => ({ label: criaNome3(c), right: 'nv ' + c.lv + (c.humor >= 3 ? ' ♥' : ''), d: (INIM3[c.id] || {}).nome + ' · ' + (PAPEL_CRIA3[c.id] || '') })), desc: n => L[n] && L[n].d, descY: 196 }); if (i < 0) { u.ap += 3; return; } c = L[i]; }
  const b = INIM3[c.id], bat = !!c.batizado, dom = 1 + (u.dom || 10) / 200, kh = Math.min(1.1, 0.4 + c.lv * 0.04), ka = Math.min(0.95, 0.35 + c.lv * 0.03);
  const inv = novaUnidade(Object.assign({}, b, { id: c.id, nome: criaNome3(c), lv: Math.max(1, c.lv) + 20, mhp: Math.round(b.mhp * kh * (bat ? 1.4 : 1)), atkF: Math.round(b.atkF * ka * dom * (bat ? 1.3 : 1)), atkM: Math.round((b.atkM || 30) * ka * dom * (bat ? 1.3 : 1)), chefe: false,
    spr: (t, st) => (b.manso ? b.manso(Math.floor(t / 10)) : b.spr ? esqCopia43(b.spr(t, st || '')) : caoMansoArt(Math.floor(t / 10))), invocada: true, cria: c, ia: null }), 'p', x, y);   // v43: arte própria
  if (u.fx && u.fx.domador) { inv.mhp = Math.round(inv.mhp * 1.2); inv.atkF = Math.round(inv.atkF * 1.2); inv.atkM = Math.round(inv.atkM * 1.2); inv.psMax = inv.ps = (inv.psMax || 3) + 1; }
  AR.criaHP = AR.criaHP || new Map(); inv.hp = Math.max(1, Math.round(inv.mhp * Math.min(1, AR.criaHP.has(c) ? AR.criaHP.get(c) : 1)));
  AR.soltas = AR.soltas || new Set(); AR.soltas.add(c);
  AR.u.push(inv); AR.fila.unshift(inv);
  u.st.atk = 24; sfx('door'); AR.fx.push({ k: 'solta', x, y, t: 0 }); poeira3(cx3(x), pyc(x, y) - 6, 14, '#ffd890', { v: 1.2 });
  falaArena('A tampa abre: ' + inv.nome + ' pula para a luta!'); if (bat) num(inv, inv.nome.toUpperCase(), '#ffd890');
  if ((c.humor || 0) >= 3) { aplicarEst3(inv, 'grito', 2, 100, true); num(inv, 'FELIZ', '#ff9ac0'); }
  await wait(22);
  if (!G.flags.tutDomador3) { G.flags.tutDomador3 = true; await say('[Criatura em campo. Ela age logo depois de você e tem GOLPES PRÓPRIOS (menu Técnicas dela). E você ganha técnicas de SINCRONIA enquanto ela estiver de pé: Ordem, Troca, Lamber a Ferida, Instigar, Recolher, Golpe Combinado, Sacrifício. Até ' + controle3() + ' em campo.]', 'sis'); }
};
// remove uma criatura de campo (recolher/sacrifício) guardando a vida
function recolherCria3(o, cura = 0.3, cansa = false) {
  AR.criaHP = AR.criaHP || new Map(); AR.criaHP.set(o.cria, Math.min(1, o.hp / o.mhp + cura));
  if (cansa) (AR.cansadas = AR.cansadas || new Set()).add(o.cria);
  o.recolhida = true; o.hp = 0; o.capturado = true; const i = AR.fila.indexOf(o); if (i >= 0) AR.fila.splice(i, 1);
  poeira3(cxu(o), cyu(o) - 10, 12, '#ffd890', { g: -0.03 });
}

// ---------- papéis e golpes próprios de cada espécie ----------
const PAPEL_CRIA3 = { cao: 'Caçador: marca e enfraquece', javali: 'Tanque que empurra', loboGeada: 'Gelo: lentidão e Grito', engrenagem: 'Tanque: guarda e racha escudo', ponteiro: 'Dano rápido; adianta aliados', cuco: 'Distância: atordoa', sapo: 'CURA', mariposa: 'Controle: sono e esquiva' };
const aliTodos3 = true;
Object.assign(TEC3, {
  // CÃO DE FARO
  c_faro: { quem: 'cao', cria: true, nm: 'Faro', ac: 2, pm: 0, rec: 2, alc: [1, 4], alvo: 'ini', d: 'Fareja o alvo: MARCADO (magia +30%) e LIDO por 2 rodadas.', run: async (u, o) => { aplicarEst3(o, 'marcado', 2, 100); aplicarEst3(o, 'revelado', 2, 100); sfx('blip', 900); } },
  c_rasga: { quem: 'cao', cria: true, nm: 'Mordida que Rasga', ac: 3, pm: 0, alc: [1, 1], alvo: 'ini', d: 'x1,1 e pode ENFRAQUECER (60%).', run: async (u, o) => { await golpe(u, o, 1.1); if (o.hp > 0) aplicarEst3(o, 'fraco', 2, 60); } },
  c_matilha: { quem: 'cao', cria: true, batiz: true, nm: 'Matilha de Um', ac: 4, pm: 0, rec: 3, alc: [1, 1], alvo: 'ini', d: 'BATIZADO: três mordidas seguidas (x0,5 cada).', run: async (u, o) => { for (let i = 0; i < 3 && o.hp > 0; i++) { await golpe(u, o, 0.5); await wait(4); } } },
  // JAVALI-DE-ESPINHO
  c_chifrada: { quem: 'javali', cria: true, nm: 'Chifrada', ac: 3, pm: 0, rec: 1, alc: [1, 1], alvo: 'ini', d: 'x1,1 e EMPURRA uma casa (batida em parede ou gente machuca).', run: async (u, o) => { await golpe(u, o, 1.1); if (o.hp > 0) await empurrar(u, o); } },
  c_espinho: { quem: 'javali', cria: true, nm: 'Couro de Espinho', ac: 2, pm: 0, rec: 3, alvo: 'si', d: 'Eriça: CONTRAGOLPE por 2 rodadas e GUARDA agora.', run: async (u) => { aplicarEst3(u, 'contra', 2, 100); u.st.guardaPost = 1; sfx('guard'); } },
  c_estouro: { quem: 'javali', cria: true, batiz: true, nm: 'Estouro', ac: 4, pm: 0, rec: 3, alc: [2, 3], reta: true, alvo: 'ini', d: 'BATIZADO: corre em linha até o alvo, x1,4 e DERRUBA.', run: async (u, o) => { const dx = Math.sign(o.x - u.x), dy = Math.sign(o.y - u.y); while (ad(u, o) > 1 && andavel(u.x + dx, u.y + dy) && !unidadeEm(u.x + dx, u.y + dy)) { u.x += dx; u.y += dy; await wait(3); } await golpe(u, o, 1.4); if (o.hp > 0) aplicarEst3(o, 'caido', 1, 80); } },
  // LOBO-DE-GEADA
  c_mordidaFria: { quem: 'loboGeada', cria: true, nm: 'Mordida Fria', ac: 3, pm: 0, alc: [1, 1], alvo: 'ini', d: 'Geada x1,0 e LENTO (70%).', run: async (u, o) => { const t0 = TIPO3; TIPO3 = 'geada'; try { await golpe(u, o, 1.0); } finally { TIPO3 = t0; } if (o.hp > 0) aplicarEst3(o, 'lento', 1, 70); } },
  c_uivo: { quem: 'loboGeada', cria: true, nm: 'Uivo da Matilha', ac: 3, pm: 0, rec: 3, alvo: 'si', d: 'Aliados a até 3 (criaturas também) ganham GRITO (+20% de dano) por 2.', run: async (u) => { for (const q of AR.u) if (q.lado === 'p' && q.hp > 0 && ad(q, u) <= 3) aplicarEst3(q, 'grito', 2, 100, true); sfx('crit'); } },
  c_nevasca: { quem: 'loboGeada', cria: true, batiz: true, nm: 'Nevasca de Pelo', ac: 4, pm: 0, rec: 3, alvo: 'si', d: 'BATIZADO: geada em todo inimigo colado (x0,8) e chance de CONGELAR.', run: async (u) => { const t0 = TIPO3; TIPO3 = 'geada'; try { for (const q of AR.u.slice()) if (q.lado === 'e' && q.hp > 0 && ad(q, u) === 1) { await golpe(u, q, 0.8, false, true); if (q.hp > 0) aplicarEst3(q, 'congelado', 1, 45); } } finally { TIPO3 = t0; } } },
  // ENGRENAGEM-VIGIA
  c_atropelo: { quem: 'engrenagem', cria: true, nm: 'Atropelo', ac: 3, pm: 0, rec: 1, alc: [1, 2], reta: true, alvo: 'ini', d: 'x1,1 e RACHA (escudo/defesa) 60%.', run: async (u, o) => { await golpe(u, o, 1.1); if (o.hp > 0) aplicarEst3(o, 'quebrado', 2, 60); } },
  c_engrenar: { quem: 'engrenagem', cria: true, nm: 'Engrenar', ac: 2, pm: 0, rec: 2, alvo: 'si', d: 'Trava as engrenagens: GUARDA e SEIVA (cura 8% por vez) por 2. Os inimigos adoram bater nela.', run: async (u) => { u.st.guardaPost = 1; aplicarEst3(u, 'regen', 2, 100); sfx('guard'); } },
  c_moenda: { quem: 'engrenagem', cria: true, batiz: true, nm: 'Moenda', ac: 4, pm: 0, rec: 3, alvo: 'si', d: 'BATIZADO: gira e mói todo inimigo colado (x0,7) e RACHA.', run: async (u) => { for (const q of AR.u.slice()) if (q.lado === 'e' && q.hp > 0 && ad(q, u) === 1) { await golpe(u, q, 0.7, false, true); if (q.hp > 0) aplicarEst3(q, 'quebrado', 2, 80); } } },
  // PONTEIRO
  c_minuto: { quem: 'ponteiro', cria: true, nm: 'Minuto', ac: 3, pm: 0, alc: [1, 1], alvo: 'ini', d: 'Dois golpes rápidos (x0,6 cada).', run: async (u, o) => { await golpe(u, o, 0.6); if (o.hp > 0) await golpe(u, o, 0.6); } },
  c_adiantar: { quem: 'ponteiro', cria: true, nm: 'Adiantar', ac: 2, pm: 0, rec: 2, alc: [1, 3], alvo: 'ali', aliTodos: true, d: 'Adianta um aliado: +2 PASSOS agora e PASSO LIGEIRO.', run: async (u, o) => { o.ps += 2; aplicarEst3(o, 'esquiva', 1, 100, true); num(o, '+2 PASSOS', '#e8f8ff'); } },
  c_horaCheia: { quem: 'ponteiro', cria: true, batiz: true, nm: 'Hora Cheia', ac: 4, pm: 0, rec: 2, alc: [1, 3], reta: true, alvo: 'ini', d: 'BATIZADO: a lança do minuto atravessa: x1,6.', run: async (u, o) => { await golpe(u, o, 1.6, false, true); } },
  // CUCO DE GUARDA
  c_farpa: { quem: 'cuco', cria: true, nm: 'Farpa', ac: 3, pm: 0, alc: [2, 4], alvo: 'ini', visao: true, d: 'Tiro de longe (mágico) x0,95.', run: async (u, o) => { await golpe(u, o, 0.95, true, true); } },
  c_cuco: { quem: 'cuco', cria: true, nm: 'Cuco!', ac: 3, pm: 0, rec: 2, alc: [2, 4], alvo: 'casa', area: (u, x, y) => [[x, y], [x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]], d: 'Grito em cruz: x0,4 e TONTO (60%).', run: async (u, x, y, cs) => { for (const [a, b] of cs) { const o = unidadeEm(a, b); if (o && o.lado === 'e' && o.hp > 0) { await golpe(u, o, 0.4, true, true); if (o.hp > 0) aplicarEst3(o, 'tonto', 1, 60); } } } },
  c_despertador: { quem: 'cuco', cria: true, batiz: true, nm: 'Despertador', ac: 2, pm: 0, rec: 2, alc: [1, 4], alvo: 'ali', aliTodos: true, d: 'BATIZADO: acorda um aliado (tira Sono, Tonto, Lento) e dá GRITO.', run: async (u, o) => { for (const k of ['sono', 'tonto', 'lento', 'congelado']) delete o.st[k]; aplicarEst3(o, 'grito', 2, 100, true); sfx('blip', 1200); } },
  // SAPO-BÁLSAMO (novo)
  c_balsamo: { quem: 'sapo', cria: true, nm: 'Bálsamo', ac: 3, pm: 0, rec: 1, alc: [1, 3], alvo: 'ali', aliTodos: true, d: 'Cura 25% da vida de um aliado (criaturas também) e tira Queimando.', run: async (u, o) => { const c = Math.round(o.mhp * 0.25); o.hp = Math.min(o.mhp, o.hp + c); delete o.st.queimando; num(o, '+' + c, '#6aff8a'); sfx('item'); } },
  c_lingua: { quem: 'sapo', cria: true, nm: 'Língua', ac: 3, pm: 0, rec: 1, alc: [1, 3], reta: true, alvo: 'ini', d: 'x0,8 e PUXA o alvo até perto do sapo.', run: async (u, o) => { await golpe(u, o, 0.8, false, true); if (o.hp > 0) for (let i = 0; i < 2 && ad(o, u) > 1; i++) puxarPara3(o, u.x, u.y); } },
  c_lagoa: { quem: 'sapo', cria: true, batiz: true, nm: 'Lagoa Morna', ac: 4, pm: 0, rec: 3, alvo: 'si', d: 'BATIZADO: aliados a até 2 curam 15% e ganham SEIVA por 2.', run: async (u) => { for (const q of AR.u) if (q.lado === 'p' && q.hp > 0 && ad(q, u) <= 2) { const c = Math.round(q.mhp * 0.15); q.hp = Math.min(q.mhp, q.hp + c); num(q, '+' + c, '#6aff8a'); aplicarEst3(q, 'regen', 2, 100, true); } sfx('item'); } },
  // MARIPOSA-DO-SONO (nova)
  c_poSono: { quem: 'mariposa', cria: true, nm: 'Pó de Sono', ac: 3, pm: 0, rec: 1, alc: [1, 3], alvo: 'ini', d: 'x0,5 mágico e DORMIR (55%; acorda ao levar dano).', run: async (u, o) => { await golpe(u, o, 0.5, true, true); if (o.hp > 0) aplicarEst3(o, 'sono', 2, 55); } },
  c_asas: { quem: 'mariposa', cria: true, nm: 'Asas Claras', ac: 2, pm: 0, rec: 2, alc: [1, 3], alvo: 'ali', aliTodos: true, d: 'Um aliado ganha PASSO LIGEIRO (o próximo golpe nele sai pela metade).', run: async (u, o) => { aplicarEst3(o, 'esquiva', 1, 100, true); } },
  c_lanterna: { quem: 'mariposa', cria: true, batiz: true, nm: 'Lanterna Falsa', ac: 4, pm: 0, rec: 3, alc: [2, 4], alvo: 'casa', area: (u, x, y) => { const L = []; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) L.push([x + dx, y + dy]); return L; }, d: 'BATIZADO: luz que engana, 3x3: TONTO (60%) e MARCADO.', run: async (u, x, y, cs) => { for (const [a, b] of cs) { const o = unidadeEm(a, b); if (o && o.lado === 'e' && o.hp > 0) { aplicarEst3(o, 'tonto', 1, 60); aplicarEst3(o, 'marcado', 2, 100, true); } } sfx('rune'); } }
});
// ---------- SINCRONIA (técnicas do baú com criatura em campo) ----------
const pegaCria3 = (u, o) => !!(o && o.invocada && !o.guardado && o.lado === 'p' && o.hp > 0);
Object.assign(TEC3, {
  s_ordem: { quem: 'bau', sinc: true, nm: 'Ordem: Ataque!', ac: 3, pm: 10, rec: 2, alc: [1, 6], alvo: 'ali', alvoCria: true, d: 'SINCRONIA: a criatura ataca AGORA, fora da vez dela (golpe básico, x0,9).',
    run: async (u, o) => { const A = armaDe(o); const alvos = AR.u.filter(q => q.lado === 'e' && q.hp > 0 && podeAtingir3(o, q.x, q.y, A)); if (!alvos.length) { falaArena(o.nome + ' não alcança ninguém.'); return; }
      AR.alcVis = (x, y) => podeAtingir3(o, x, y, A); const a = await escolherCasa(o, (x, y) => { const q = unidadeEm(x, y); return q && q.lado === 'e' && podeAtingir3(o, x, y, A); }, '#ff6a6a'); AR.alcVis = null;
      const t = a ? unidadeEm(a.x, a.y) : alvos[0]; num(o, 'ORDEM!', '#ffe8b0'); await ataque3(o, t.x, t.y, 0.9); } },
  s_troca: { quem: 'bau', sinc: true, nm: 'Troca', ac: 2, pm: 6, alc: [1, 6], alvo: 'ali', alvoCria: true, d: 'SINCRONIA: você e a criatura TROCAM de lugar (sem travar).',
    run: async (u, o) => { const [x, y] = [u.x, u.y]; AR.fx.push({ k: 'vao', x, y, t: 0 }); AR.fx.push({ k: 'vao', x: o.x, y: o.y, t: 0 }); sfx('rune'); u.x = o.x; u.y = o.y; o.x = x; o.y = y; u.escapou = true; await wait(10); } },
  s_lamber: { quem: 'bau', sinc: true, nm: 'Lamber a Ferida', ac: 3, pm: 8, rec: 1, alc: [1, 3], alvo: 'ali', alvoCria: true, d: 'SINCRONIA: cura 35% da criatura e você ganha 10 de Tensão.',
    run: async (u, o) => { const c = Math.round(o.mhp * 0.35); o.hp = Math.min(o.mhp, o.hp + c); num(o, '+' + c, '#6aff8a'); tensao3(10); sfx('item'); } },
  s_instigar: { quem: 'bau', sinc: true, nm: 'Instigar', ac: 2, pm: 6, rec: 4, alc: [1, 4], alvo: 'ali', alvoCria: true, d: 'SINCRONIA: GRITO (+20% de dano) por 2 rodadas e +1 passo na próxima vez dela.',
    run: async (u, o) => { aplicarEst3(o, 'grito', 2, 100); o.psMax = (o.psMax || 3) + 1; o._instig = 1; sfx('crit'); } },
  s_recolher: { quem: 'bau', sinc: true, nm: 'Recolher', ac: 1, pm: 0, alc: [1, 4], alvo: 'ali', alvoCria: true, d: 'SINCRONIA: a criatura volta para a tampa e se cura 30%. Pode sair de novo depois (abre vaga de controle).',
    run: async (u, o) => { falaArena(o.nome + ' volta para a tampa.'); sfx('chomp'); recolherCria3(o, 0.3); await wait(10); } },
  s_combo: { quem: 'bau', sinc: true, nm: 'Golpe Combinado', ac: 4, pm: 0, t: 25, rec: 2, alc: [1, 1], alvo: 'ini', pode: (u, o) => emCampo3().some(c => podeAtingir3(c, o.x, o.y, armaDe(c))), d: 'SINCRONIA: você e uma criatura que alcance o alvo batem juntos (x1,2 cada). 25 de Tensão.',
    run: async (u, o) => { const c = emCampo3().find(c => podeAtingir3(c, o.x, o.y, armaDe(c))); await golpe(u, o, 1.2); if (c && o.hp > 0) { num(c, 'JUNTOS!', '#ffe8b0'); await golpe(c, o, 1.2, !!armaDe(c).mag, ad(c, o) > 1); } } },
  s_sacrificio: { quem: 'bau', sinc: true, nm: 'Sacrifício', ac: 2, pm: 0, rec: 99, alc: [1, 4], alvo: 'ali', alvoCria: true, d: 'SINCRONIA: a criatura volta CANSADA (não sai mais nesta luta) e te dá metade da vida que tinha, 30 de Tensão e GRITO.',
    run: async (u, o) => { const c = Math.round(o.hp * 0.5); recolherCria3(o, 0, true); u.hp = Math.min(u.mhp, u.hp + c); num(u, '+' + c, '#6aff8a'); tensao3(30); aplicarEst3(u, 'grito', 2, 100, true); falaArena(o.nome + ' dá a força dele para o baú.'); sfx('rune'); } }
});
// alvos: criatura (alvoCria) ou qualquer aliado (aliTodos)
{ const _pt = podeTec3; podeTec3 = function (u, T, x, y) {
  if (T.alvo === 'ali' && (T.alvoCria || T.aliTodos)) { const d = ad(u, { x, y }), [mn, mx] = T.alc || [1, 1]; if (d < mn || d > mx) return false; const o = unidadeEm(x, y); if (!o || o.lado !== u.lado || o.hp <= 0) return false; return T.alvoCria ? pegaCria3(u, o) : true; }
  return _pt.apply(this, arguments);
}; }
// quem tem quais técnicas: criatura = golpes da espécie (o 3º só batizada); baú = sincronia só com criatura em campo
{ const _td = tecsDe3; tecsDe3 = function (u) {
  let L = _td.apply(this, arguments);
  if (u.invocada) { L = Object.keys(TEC3).filter(k => TEC3[k].cria && TEC3[k].quem === u.id && (!TEC3[k].batiz || (u.cria && u.cria.batizado))); return L; }
  if (u.id === 'bau') L = L.filter(k => !TEC3[k].sinc || emCampo3().length > 0);
  return L;
}; }
// Instigar: o passo extra dura uma vez
{ const _pv = proximaVez; proximaVez = function () { const r = _pv.apply(this, arguments); const v = AR && AR.vez; if (v && v._instig) { v._instig--; if (!v._instig) v.psMax = Math.max(1, (v.psMax || 3) - 1); } return r; }; }

// ---------- depois da luta: feridas, fugas, humor ----------
{ const _a3D = arena3; arena3 = function (cfg) { const p = _a3D.apply(this, arguments), A = AR; return p.then(async r => {
  const fugiu = [];
  for (const c of (A.soltas || [])) {
    const u = A.u.find(q => q.cria === c);
    if (u && u.hp <= 0 && !u.recolhida) { c.ferido = true; c.quedas = (c.quedas || 0) + 1; c.humor = Math.max(0, (c.humor || 1) - 1); if (c.quedas >= 3) fugiu.push(c); }
    else { c.quedas = 0; if (r === 'win') c.humor = Math.min(3, (c.humor || 1) + 1); }
  }
  for (const c of fugiu) { const i = G.criaturas.indexOf(c); if (i >= 0) G.criaturas.splice(i, 1); }
  const fer = [...(A.soltas || [])].filter(c => c.ferido && !fugiu.includes(c));
  const L = [...fer.map(c => criaNome3(c) + ' está FERIDO: não sai até vocês descansarem.'), ...fugiu.map(c => criaNome3(c) + ' caiu três vezes seguidas e FUGIU. A tampa ficou mais leve.')];
  if (L.length && !cfg.semPremio) { sfx(fugiu.length ? 'cancel' : 'blip'); await panel(L, { title: 'INVENTÁRIO VIVO', x: -OXW() + Math.max(8, (W - 300) / 2), y: 80, w: Math.min(W - 16, 300) }); }
  return r; }); }; }
{ const _dsD = descansar3; descansar3 = async function () { const r = await _dsD.apply(this, arguments); for (const c of G.criaturas || []) c.ferido = false; return r; }; }

// ---------- tela INVENTÁRIO VIVO (sede) ----------
async function telaVivo3() {
  for (;;) {
    const C = G.criaturas || [];
    if (!C.length) { await say('[O inventário vivo está vazio (vagas: ' + vagasVivo3() + '). Engula uma criatura com 40% da vida ou menos.]', 'sis'); return; }
    const hum = c => ['triste', 'quieto', 'contente', 'FELIZ'][c.humor ?? 1];
    const ops = C.map(c => ({ label: criaNome3(c) + (c.ferido ? ' (ferido)' : ''), right: 'nv ' + c.lv, d: (INIM3[c.id] || {}).nome + ' · ' + (PAPEL_CRIA3[c.id] || '') + ' · humor: ' + hum(c) + (c.quedas ? ' · quedas seguidas: ' + c.quedas + '/3' : '') }));
    ops.unshift({ label: '? Vagas e limites', right: '', d: 'Guardadas ' + C.length + '/' + vagasVivo3() + ' · com nome ' + batizados3() + '/' + vagasNome3() + ' · soltas na luta ' + controle3(G.grupo3.find(m => m.id === 'bau')) });   // v42
    const i0 = await list({ x: -OXW() + Math.max(6, (W - 220) / 2), y: 50, w: 220, title: 'Inventário vivo (' + C.length + '/' + vagasVivo3() + ')  controle ' + controle3(G.grupo3.find(m => m.id === 'bau')), items: ops, desc: n => ops[n] && ops[n].d, descY: 200 });
    if (i0 < 0) return;
    if (i0 === 0) { const b0 = G.grupo3.find(m => m.id === 'bau');
      await say('[Três contas diferentes. — GUARDADAS: quantas criaturas cabem aqui dentro (' + C.length + '/' + vagasVivo3() + '; 4, +1 no nível 45, +1 no 60).]', 'sis');
      await say('[COM NOME: quantas podem ser batizadas no Grimório, ao todo (' + batizados3() + '/' + vagasNome3() + '; 2, +1 no nível 45, +1 no 60, máximo 4). O nome é para sempre: para abrir vaga, só libertando um batizado.]', 'sis');
      await say('[SOLTAS NA LUTA: quantas podem estar fora da tampa ao mesmo tempo (' + controle3(b0) + '; 2, +1 no nível 50, +1 com acessório de domador).]', 'sis'); continue; }
    const i = i0 - 1; const c = C[i], b = INIM3[c.id] || {};
    const tecs = Object.keys(TEC3).filter(k => TEC3[k].cria && TEC3[k].quem === c.id);
    await panel([criaNome3(c) + (c.batizado ? '  (' + b.nome + ')' : '') + '   nível ' + c.lv + '   (' + (c.xp || 0) + '/' + (2 + c.lv) + ' lutas)', 'Papel: ' + (PAPEL_CRIA3[c.id] || '?') + '   Humor: ' + hum(c) + (c.ferido ? '   FERIDO' : '') + (c.quedas ? '   quedas ' + c.quedas + '/3' : ''),
      ...tecs.map(k => (TEC3[k].batiz && !c.batizado ? '[nome] ' : '') + TEC3[k].nm + ': ' + TEC3[k].d)], { title: 'Ficha', x: -OXW() + 8, y: 46, w: Math.min(W - 16, 400) });
    const dia = Math.floor(hora3() / 1440);
    const ac = [{ label: 'Brincar', d: 'Uma vez por dia: humor +1 e +1 luta de experiência.', disabled: c.brincou === dia }, { label: 'Libertar', d: 'Soltar de vez, fora da luta. Abre uma vaga. Não tem volta.' }];
    const j = await list({ x: -OXW() + Math.max(6, (W - 160) / 2), y: 120, w: 160, title: criaNome3(c), items: ac, desc: n => ac[n].d, descY: 200, allowDisabled: true });
    if (j === 0 && !ac[0].disabled) { c.brincou = dia; c.humor = Math.min(3, (c.humor ?? 1) + 1); c.xp = (c.xp || 0) + 1; if (c.xp >= 2 + c.lv) { c.xp = 0; c.lv++; } sfx('item'); await say(['* Vocês correm em volta do poço até ' + criaNome3(c) + ' cansar. Você cansa primeiro.', '* ' + criaNome3(c) + ' traz um graveto. Você engole o graveto. Ele fica ofendido, depois acha graça.', '* Você abre a tampa e ' + criaNome3(c) + ' entra e sai, entra e sai, umas trinta vezes. É o brinquedo preferido dele: você.'][dia % 3]); }
    if (j === 1) { const r = await escolhaD20('* Libertar ' + criaNome3(c) + '? Ele vai embora para o mato e não volta.', [{ curto: 'Libertar', txt: 'Abrir a tampa e deixar ir.' }, { curto: 'Não', txt: 'Ficar com ele.' }], 'n'); if (r.i === 0) { G.criaturas.splice(i, 1); await say('* ' + criaNome3(c) + ' olha para trás uma vez antes de sumir no mato.'); } }
    salvar3();
  }
}
{ const X = (typeof SEDE_SUB3 !== 'undefined') ? SEDE_SUB3 : null; if (X) { X.vivo = { k: 'vivo', label: 'Inventário vivo', d: 'Ficha de cada criatura: golpes, humor, feridas. Brincar, libertar.', run: telaVivo3 }; } }
// o submenu "Formação e criaturas" lista o inventário vivo também
{ const G0 = SEDE_EXTRA3.find(q => q.k === 'grupoC'); if (G0) { G0.cond = () => true; const run0 = G0.run; G0.run = async () => {
  for (;;) { const L = [{ label: 'Inventário vivo', d: 'Ficha de cada criatura: golpes, humor, feridas. Brincar, libertar.', run: telaVivo3 }, ...['filhoteV', 'batizar', 'formacao'].map(k => SEDE_SUB3 && SEDE_SUB3[k]).filter(X => X && (!X.cond || X.cond()))];
    const i = await list({ x: -OXW() + Math.max(6, W - 170), y: 70, w: 160, title: 'Formação e criaturas', items: L.map(X => ({ label: X.label, d: X.d })), desc: n => L[n] && L[n].d, descY: 200 }); if (i < 0) return; await L[i].run(); salvar3(); } }; } }

// ---------- criaturas novas: SAPO-BÁLSAMO e MARIPOSA-DO-SONO ----------
function sapoArt(f, est) { const k = 'sap' + (f % 2) + est; if (A3[k]) return A3[k]; const P = new Pix(26, 20), b = f % 2, C = ramp('#5a9a5a');
  P.ball(13, 13, 10, 6, C, { amb: 0.4 }); P.ball(13, 15, 7, 3, ramp('#c8d8a0')); P.ball(7, 6 - b, 3, 3, C); P.ball(19, 6 - b, 3, 3, C); P.p(7, 5 - b, '#1a1a1a'); P.p(19, 5 - b, '#1a1a1a'); P.p(8, 5 - b, '#ffffff'); P.p(20, 5 - b, '#ffffff');
  P.rect(3, 17, 5, 2, C[1]); P.rect(18, 17, 5, 2, C[1]); for (let i = 0; i < 4; i++) P.p(8 + i * 3, 9 + (i % 2), '#8ac85a');
  if (est === 'atk') { P.rect(13, 13, 12, 1, '#e86a8a'); P.p(25, 13, '#e86a8a'); } else if (b) { P.ball(22, 3, 2, 2, ramp('#c8f0ff')); }
  return A3[k] = P.outline().canvas(); }
function mariposaArt(f, est) { const k = 'mar' + (f % 3) + est; if (A3[k]) return A3[k]; const P = new Pix(30, 24), a = [0, 3, 1][f % 3], C = ramp('#d8d0b8');
  P.poly([[15, 12], [2, 2 + a], [4, 16 - a], [14, 15]], C[2]); P.poly([[15, 12], [28, 2 + a], [26, 16 - a], [16, 15]], C[2]); P.ball(8, 8 + a / 2, 2, 2, ramp('#8ad8ff')); P.ball(22, 8 + a / 2, 2, 2, ramp('#8ad8ff'));
  P.rect(14, 8, 3, 12, '#7a6a5a'); P.p(14, 7, '#2a2a2a'); P.p(16, 7, '#2a2a2a'); P.line(14, 7, 11, 2, '#7a6a5a'); P.line(16, 7, 19, 2, '#7a6a5a');
  if (est === 'atk') for (let i = 0; i < 5; i++) P.p(10 + i * 3, 20 + (i % 2), '#e8e0ff');
  return A3[k] = P.outline().canvas(); }
Object.assign(INIM3, {
  sapo: { nome: 'Sapo-Bálsamo', mhp: 380, atkF: 60, atkM: 70, defF: 30, defM: 40, vel: 11, ten: 14, des: 10, ps: 3, ia: 'cao', cap: true, spr: (t, s) => sapoArt(Math.floor(t / 16), s), manso: f => sapoArt(f, ''), xp: 34 },
  mariposa: { nome: 'Mariposa-do-Sono', mhp: 300, atkF: 40, atkM: 80, defF: 20, defM: 40, vel: 17, ten: 10, des: 18, ps: 4, ia: 'cacador', alcance: 3, cap: true, spr: (t, s) => mariposaArt(Math.floor(t / 8), s), manso: f => mariposaArt(f, ''), xp: 34 }
});
Object.assign(RES3, { sapo: { geada: -20, brasa: -20 }, mariposa: { brasa: -50, luz: -20 } });
Object.assign(ESC3, { sapo: 3, mariposa: 2 });
Object.assign(FRAQ_FIS3, { sapo: ['mordida'], mariposa: ['corte'] });
Object.assign(MOVES3, {
  sapo: [{ nm: 'Língua', alc: [1, 3], reta: true, pow: 0.8, def: { k: 'desvio' }, p: 3 }, { nm: 'Pulo Pesado', alc: [1, 1], pow: 1.0, def: { k: 'anel' }, p: 2 }],
  mariposa: [{ nm: 'Pó de Sono', alc: [1, 3], pow: 0.4, def: { k: 'desvio' }, st: ['sono', 1, 40], p: 3, rec: 2 }, { nm: 'Asa', alc: [1, 1], pow: 0.8, def: { k: 'anel' }, p: 2 }]
});
Object.assign(XP3, { sapo: 34, mariposa: 34 }); Object.assign(COBRE3, { sapo: 3, mariposa: 4 });
Object.assign(ARMA3, { cao: ARMA3.cao, javali: { nm: 'Presa', min: 1, max: 1, forma: 'unico', pow: 1 }, loboGeada: { nm: 'Mordida', min: 1, max: 1, forma: 'unico', pow: 0.95 }, sapo: { nm: 'Língua', min: 1, max: 2, reta: true, forma: 'unico', pow: 0.8 }, mariposa: { nm: 'Asa', min: 1, max: 2, forma: 'unico', pow: 0.8, mag: true } });
if (typeof EXPED3 !== 'undefined') {
  if (EXPED3.bosque) { const f0 = EXPED3.bosque.inim; EXPED3.bosque.inim = () => { const L = f0(); if (Math.random() < 0.6) L[L.length - 1] = 'sapo'; return L; }; EXPED3.bosque.d += ' Às vezes, um Sapo-Bálsamo (cura; dá para engolir).'; }
  if (EXPED3.estrada) { const f0 = EXPED3.estrada.inim; EXPED3.estrada.inim = () => { const L = f0(); if (Math.random() < 0.6) L.push('mariposa'); return L; }; EXPED3.estrada.d += ' Mariposas-do-Sono no mato (dá para engolir).'; }
}
