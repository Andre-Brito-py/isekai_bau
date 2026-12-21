// ================= T4: O VÃO DESPERTO — a forma final do baú (escolha de 1 entre 3, como na T1 e na T2) =================
// Pedido do usuário (21/12): a última evolução vem no FIM DO CAP. 8, para o jogador ainda jogar com ela nos Caps. 9–11.
// É uma ESCOLHA no momento da evolução (tela com descrição, atributos e técnicas). Arte feita pelo usuário (folhas sem
// partículas; a AURA de cada uma é efeito animado em código, aqui). Arte: IA3 fb_* (Bastião), fa_* (Âmbar), fn_* (Ninho).
// G.flags.formaFinal4 = 'bastiao' | 'ambar' | 'ninho'; G.flags.forma6 = 'bastiao4' | 'ambar4' | 'ninho4' (usa o mesmo motor
// das formas da T3: atributos por multiplicador, troca de arte e "Formas do baú" na Casa do Baú).
const FF4 = {
  bastiao: { f6: 'bastiao4', pre: 'fb_', nm: 'Bastião do Vão', papel: 'Físico · Muralha', cor: '#8ab4e8', cor2: '#3a4a6a', fundo: '#10141e',
    mult: { mhp: 1.5, atkF: 1.32, atkM: 1.0, defF: 1.55, defM: 1.3, ten: 8 },
    d: 'Pedra do Vão por fora, porta por dentro. A tampa virou ameia, a fechadura virou portão, e no alto tremula uma bandeira que ninguém costurou. O Bastião não foge: quem quer chegar nos seus passa por ele primeiro.',
    pas: 'GUARDA: aliados vizinhos ao Bastião levam 15% menos dano.',
    tecs: ['bastMuralha4', 'bastPe4', 'bastInvestida4', 'bastPortao4'] },
  ambar: { f6: 'ambar4', pre: 'fa_', nm: 'Âmbar do Vão', papel: 'Mágico · Sintonia', cor: '#ffb84a', cor2: '#8a3a10', fundo: '#1a0e08',
    mult: { mhp: 1.25, atkF: 1.0, atkM: 1.52, defF: 1.15, defM: 1.38, ten: 10 },
    d: 'A madeira virou resina, e a resina guarda: lembranças presas como insetos no âmbar, runas de ouro, fitas que se mexem sem vento. Não lança feitiço sozinha: canta junto com a Voz de Âmbar.',
    pas: 'SINTONIA: a barra de Âmbar começa com +25 e enche 50% mais rápido.',
    tecs: ['ambLembranca4', 'ambChuva4', 'ambLanterna4', 'ambCoro4'] },
  ninho: { f6: 'ninho4', pre: 'fn_', nm: 'Ninho do Vão', papel: 'Invocador · Suporte', cor: '#a8e070', cor2: '#3a5a1a', fundo: '#0e1608',
    mult: { mhp: 1.32, atkF: 1.08, atkM: 1.26, defF: 1.26, defM: 1.26, ten: 8 },
    d: 'A tampa virou telhado, a fechadura virou janela redonda, e o fundo virou casa: musgo, flor, um passarinho que fez ninho no alto. Quem o baú chama nasce mais forte; quem luta perto, respira melhor.',
    pas: 'NINHO: criaturas e Guardados chamados nascem com +25% em tudo.',
    tecs: ['ninChamado4', 'ninAbrigo4', 'ninRevoada4', 'ninPrimavera4'] }
};
const formaFinal4 = () => (G.flags && G.flags.formaFinal4) || '';
const FF4_DE6 = { bastiao4: 'bastiao', ambar4: 'ambar', ninho4: 'ninho' };
const ffAtiva4 = () => FF4_DE6[forma6()] || '';
for (const [k, F] of Object.entries(FF4)) FORMAS6[F.f6] = { nm: F.nm, curto: F.nm.split(' ')[0], tem: () => formaFinal4() === k, el: null, mult: F.mult, d: F.d, pas: F.pas };

// ---------- a arte: o mesmo troca-troca das formas da T3, com os prefixos novos ----------
{ const _sf4 = syncForma6; syncForma6 = function () {
  const k = ffAtiva4(); if (!k) return _sf4.apply(this, arguments);
  if (!IA3ok) return; const f = forma6(); if (IA3F6 === f) return;
  if (!IA3B6) { IA3B6 = {}; for (const q of Object.keys(IA3)) if (q.startsWith('b_')) IA3B6[q] = IA3[q]; }
  const pre = FF4[k].pre;
  for (const q in IA3B6) { const s = q.slice(2); IA3[q] = IA3[pre + s] && IA3[pre + s].length ? IA3[pre + s] : IA3B6[q]; }
  const ab = IA3[pre + 'frente_abre'], ex = IA3[pre + 'expr']; if (ab && ex) IA3.b_expr = [ab[0], ab[1], ex[2], ex[3], ex[4]];
  IA3F6 = f;
}; }

// ---------- as AURAS (efeito animado; as folhas vieram sem partículas de propósito) ----------
function auraBastiao4(x, y, t, raio = 14, n = 5, esc = 1) {
  // lascas de pedra que orbitam devagar e encaixam no chão, faíscas azuis de escudo e poeira subindo do pé
  for (let i = 0; i < n; i++) {
    const ph = ((t * 0.3 + i * 200 / n) % 200) / 200, a = ph * 6.28 + i * 1.25, r = (raio + 5) * esc, cx = x + Math.cos(a) * r, cy = y + 6 * esc + Math.sin(a) * r * 0.3 - Math.sin(ph * 3.14) * 6 * esc;
    const atras = Math.sin(a) < 0; bx.globalAlpha = atras ? 0.5 : 0.95; const s = Math.max(2, Math.round(3 * esc));
    bx.fillStyle = '#2a2e3a'; bx.fillRect(Math.round(cx) - 1, Math.round(cy) - 1, s + 2, s + 1); bx.fillStyle = i % 2 ? '#8a90a0' : '#6a7080'; bx.fillRect(Math.round(cx), Math.round(cy), s, s - 1); bx.fillStyle = '#c0c8d8'; bx.fillRect(Math.round(cx), Math.round(cy), 1, 1);
  }
  const pul = (t % 120) / 120; if (pul < 0.5) { bx.globalAlpha = (0.5 - pul) * 1.2; bx.strokeStyle = '#8ab4e8'; bx.lineWidth = 1; bx.beginPath(); bx.ellipse(x, y + 12 * esc, (raio + pul * 24) * esc, (4 + pul * 6) * esc, 0, 0, 7); bx.stroke(); }
  for (let i = 0; i < 3; i++) { const ph = ((t * 0.8 + i * 67) % 100) / 100; bx.globalAlpha = (1 - ph) * 0.9; bx.fillStyle = i % 2 ? '#bfe0ff' : '#6a9ad8'; bx.fillRect(Math.round(x + Math.sin(t / 17 + i * 2.1) * raio * 0.8 * esc), Math.round(y - 4 * esc - ph * 22 * esc), 1, 2); }
  for (let i = 0; i < 3; i++) { const ph = ((t * 0.6 + i * 41) % 100) / 100; bx.globalAlpha = (1 - ph) * 0.5; bx.fillStyle = '#8a8070'; bx.fillRect(Math.round(x + (i - 1) * raio * 0.9 * esc + Math.sin(t / 9 + i) * 2), Math.round(y + 12 * esc - ph * 8 * esc), 2, 1); }
  bx.globalAlpha = 1;
}
function auraAmbar4(x, y, t, raio = 14, n = 5, esc = 1) {
  // gotas de resina subindo, LEMBRANÇAS presas em pedacinhos de âmbar girando (uma silhueta pequena dentro), anel de filigrana
  luz3(x, y + 2 * esc, Math.max(6, 16 * esc), '#ffb040', 0.16 + Math.sin(t / 22) * 0.05);
  for (let i = 0; i < n; i++) {
    const ph = ((t * 0.4 + i * 200 / n) % 200) / 200, a = ph * 6.28 * 1.5 + i * 1.6, r = (raio + 3 + Math.sin(t / 30 + i) * 2) * esc, cx = Math.round(x + Math.cos(a) * r), cy = Math.round(y + Math.sin(a) * r * 0.4 - ph * 16 * esc), al = Math.sin(ph * 3.14);
    const w = Math.max(3, Math.round(4 * esc)), h = Math.max(4, Math.round(5 * esc));
    bx.globalAlpha = al * 0.9; bx.fillStyle = '#8a3a10'; bx.fillRect(cx - 1, cy - 1, w + 2, h + 2); bx.fillStyle = '#e89030'; bx.fillRect(cx, cy, w, h); bx.fillStyle = '#ffd890'; bx.fillRect(cx, cy, w, 1);
    bx.fillStyle = '#5a2008'; if (i % 3 === 0) { bx.fillRect(cx + 1, cy + 1, 1, 1); bx.fillRect(cx + 1, cy + 2, w - 2, 2); } else if (i % 3 === 1) { bx.fillRect(cx + 1, cy + 2, w - 2, 1); bx.fillRect(cx + 2, cy + 1, 1, 3); } else { bx.fillRect(cx + 1, cy + h - 2, w - 2, 1); bx.fillRect(cx + w - 2, cy + 1, 1, h - 3); }
  }
  bx.globalAlpha = 0.35 + Math.sin(t / 16) * 0.15; bx.strokeStyle = '#ffd24a'; bx.lineWidth = 1; bx.beginPath(); bx.ellipse(x, y + 12 * esc, (raio + 2) * esc, 4 * esc, 0, 0, 7); bx.stroke();
  for (let i = 0; i < 8; i++) { const a = t / 40 + i * 0.785; bx.globalAlpha = 0.6; bx.fillStyle = '#fff0a0'; bx.fillRect(Math.round(x + Math.cos(a) * (raio + 2) * esc), Math.round(y + 12 * esc + Math.sin(a) * 4 * esc), 1, 1); }
  for (let i = 0; i < 5; i++) { const ph = ((t * 0.7 + i * 47) % 100) / 100; bx.globalAlpha = (1 - ph) * 0.85; bx.fillStyle = i % 2 ? '#ffb040' : '#ffe8a0'; bx.fillRect(Math.round(x + Math.sin(t / 15 + i * 1.9) * raio * 0.9 * esc), Math.round(y + 8 * esc - ph * 34 * esc), 1, 2); }
  bx.globalAlpha = 1;
}
function auraNinho4(x, y, t, raio = 14, n = 5, esc = 1) {
  // folhas caindo em espiral, vagalumes, pétalas, e um passarinho que dá a volta de vez em quando
  for (let i = 0; i < n; i++) {
    const ph = ((t * 0.35 + i * 200 / n) % 200) / 200, a = ph * 6.28 + i * 1.4, r = (raio + 4) * esc, cx = Math.round(x + Math.cos(a) * r + Math.sin(t / 11 + i) * 2), cy = Math.round(y - 14 * esc + ph * 30 * esc), al = Math.sin(ph * 3.14);
    bx.globalAlpha = al * 0.95;
    if (i % 3 === 2) { bx.fillStyle = '#f0c8e0'; bx.fillRect(cx, cy, 2, 1); bx.fillRect(cx + 1, cy + 1, 1, 1); bx.fillStyle = '#fff0a0'; bx.fillRect(cx + 1, cy, 1, 1); }
    else { const vira = Math.cos(t / 9 + i) > 0; bx.fillStyle = i % 2 ? '#6aa83a' : '#8ac850'; if (vira) { bx.fillRect(cx, cy, 3, 1); bx.fillRect(cx + 1, cy + 1, 2, 1); } else { bx.fillRect(cx, cy, 1, 3); bx.fillRect(cx + 1, cy + 1, 1, 2); } bx.fillStyle = '#3a6a1a'; bx.fillRect(cx, cy, 1, 1); }
  }
  for (let i = 0; i < 4; i++) { const ph = ((t * 0.5 + i * 61) % 100) / 100, liga = Math.sin(t / 7 + i * 3) > -0.2; if (!liga) continue; const fx = x + Math.sin(t / 23 + i * 1.7) * (raio + 6) * esc, fy = y - 2 * esc + Math.cos(t / 19 + i * 2.3) * 9 * esc - ph * 6;
    luz3(fx, fy, 3, '#e8ff80', 0.35); bx.globalAlpha = 0.95; bx.fillStyle = '#f0ffa0'; bx.fillRect(Math.round(fx), Math.round(fy), 1, 1); }
  const pc = (t % 600) / 600; if (pc < 0.25) { const k = pc / 0.25, a = k * 6.28, px = Math.round(x + Math.cos(a) * (raio + 10) * esc), py = Math.round(y - 18 * esc + Math.sin(a) * 5 * esc), asa = (t >> 2) & 1;
    bx.globalAlpha = 1; bx.fillStyle = '#a86a3a'; bx.fillRect(px, py, 3, 2); bx.fillStyle = '#e8c890'; bx.fillRect(px + 1, py + 1, 1, 1); bx.fillStyle = '#7a4a2a'; if (asa) bx.fillRect(px, py - 1, 2, 1); else bx.fillRect(px, py + 2, 2, 1); }
  bx.globalAlpha = 1;
}
const AURA_FF4 = { bastiao: auraBastiao4, ambar: auraAmbar4, ninho: auraNinho4 };
{ const _l4 = letrasPalimpsesto3; letrasPalimpsesto3 = function (x, y, t, raio = 14, n = 5, esc = 1) { const k = ffAtiva4(); if (!k) return _l4.apply(this, arguments);
  if (esc < 0.6) return AURA_FF4[k](x, y + 6, t, raio * 2.4, n + 2, 0.85);   // na arena a chamada vem pequena demais para a forma final
  return AURA_FF4[k](x, y, t, raio, n, esc); }; }

// ---------- as técnicas (só na forma escolhida, só no baú de verdade) ----------
{ const _tf4 = tecsDe3; tecsDe3 = function (u) { const L = _tf4.apply(this, arguments); return L.filter(k => { const T = TEC3[k]; return !T || !T.formaF4 || (u && !u.humano && u.id === 'bau' && T.formaF4 === ffAtiva4()); }); }; }
const linha4 = (u, x, y, n) => { const dx = Math.sign(x - u.x), dy = Math.sign(y - u.y), L = []; for (let i = 1; i <= n; i++) { const a = u.x + dx * i, b = u.y + dy * i; if (!dentro(a, b) || ['pedra'].includes(terreno(a, b))) break; L.push([a, b]); } return L; };
const ehChamado4 = o => !!(o && o.lado === 'p' && (o.cria || o.guardado || o.invocada));
Object.assign(TEC3, {
  // ---- BASTIÃO DO VÃO ----
  bastMuralha4: { quem: 'bau', formaF4: 'bastiao', nm: 'Muralha do Vão', ac: 3, pm: 14, rec: 3, alvo: 'si', d: 'A tampa sobe como muralha: aliados a até 2 ganham VELA (metade do próximo golpe) e o Bastião fica com TAMPA REFLETORA por 2.',
    run: async (u) => { sfx('guard'); shake(4); for (const o of AR.u) if (o.lado === 'p' && o.hp > 0 && o !== u && ad(o, u) <= 2) { aplicarEst3(o, 'vela', 1, 100, true); num(o, 'MURALHA', '#8ab4e8'); for (let i = 0; i < 5; i++) poeira3(cxu(o), cyu(o) - 8, 1, '#8a90a0', { g: -0.03 }); }
      u.st.reflete = 2; num(u, 'TAMPA REFLETORA', '#e8e0c8'); await wait(12); } },
  bastPe4: { quem: 'bau', formaF4: 'bastiao', nm: 'Pé de Torre', ac: 4, pm: 12, rec: 2, alc: [1, 1], alvo: 'ini', d: 'O Bastião levanta e desce com o peso de uma torre (físico x1,5). Deixa QUEBRADO (defesa menor) e pode deixar TONTO.',
    run: async (u, o) => { shake(9); sfx('crit'); await golpe(u, o, 1.5, false); if (o.hp > 0) { aplicarEst3(o, 'quebrado', 2, 85); aplicarEst3(o, 'tonto', 1, 45); } poeira3(cxu(o), cyu(o) + 4, 14, '#8a8070', { v: 1.4 }); } },
  bastInvestida4: { quem: 'bau', formaF4: 'bastiao', nm: 'Investida de Ameia', ac: 4, pm: 16, rec: 3, alc: [1, 1], alvo: 'casa', d: 'Escudo na frente, atravessa 3 casas em linha batendo em todo inimigo no caminho (físico x1,0). Deixa LENTO.',
    area: (u, x, y) => linha4(u, x, y, 3),
    run: async (u, x, y, casas) => { sfx('guard'); for (const [a, b] of casas) { poeira3(cx3(a), pyc(a, b) - 4, 4, '#8a8070', { v: 1.2 }); shake(3); await wait(4); const o = unidadeEm(a, b); if (o && o.lado !== u.lado) { await golpe(u, o, 1.0, false, true); if (o.hp > 0) aplicarEst3(o, 'lento', 2, 70); } } } },
  bastPortao4: { quem: 'bau', formaF4: 'bastiao', nm: 'Portão Fechado', ac: 5, pm: 30, rec: 6, alvo: 'si', d: 'SUPER: o Bastião fecha o portão sobre os seus. Por 2 rodadas, todo golpe em aliado a até 2 casas vai para ELE, pela metade. Cura 20% da própria vida.',
    run: async (u) => { if (typeof corteSuper3 === 'function') await corteSuper3(u, 'PORTÃO FECHADO'); shake(10); sfx('guard');
      AR.portao4 = { u, ate: (AR.rodada || 0) + 2 }; const h = Math.round(u.mhp * 0.2); u.hp = Math.min(u.mhp, u.hp + h); num(u, '+' + h, '#8aff9a');
      for (const o of AR.u) if (o.lado === 'p' && o.hp > 0 && o !== u && ad(o, u) <= 2) { num(o, 'ATRÁS DO PORTÃO', '#8ab4e8'); for (let i = 0; i < 6; i++) poeira3(cxu(o), cyu(o) - 10, 1, '#bfe0ff', { g: -0.04 }); }
      falaArena('O portão fecha. Quem quiser os de trás vai ter que passar pela pedra.'); await wait(14); } },
  // ---- ÂMBAR DO VÃO ----
  ambLembranca4: { quem: 'bau', formaF4: 'ambar', nm: 'Lembrança Presa', ac: 4, pm: 18, rec: 2, alc: [1, 5], visao: true, alvo: 'ini', d: 'Uma gota de resina acha o alvo e endurece em volta dele (mágico x1,2). ENRAIZADO (70%). Enche +8 de Âmbar.',
    run: async (u, o) => { AR.fx.push({ k: 'proj', a: { x: cxu(u), y: cyu(u) - 12 }, b: { x: cxu(o), y: cyu(o) - 10 }, t: 0, c: '#ffb040' }); sfx('rune'); await wait(8); await golpe(u, o, 1.2, true); if (o.hp > 0) aplicarEst3(o, 'enraizado', 2, 70);
      for (let i = 0; i < 10; i++) poeira3(cxu(o), cyu(o) - 8, 1, i % 2 ? '#ffb040' : '#ffe8a0', { v: 0.8 }); ambar3(8); } },
  ambChuva4: { quem: 'bau', formaF4: 'ambar', nm: 'Chuva de Resina', ac: 5, pm: 26, rec: 3, alc: [2, 5], alvo: 'casa', d: 'Resina quente cai do alto em 3x3 (mágico x0,85). Deixa LENTO. Cada inimigo atingido enche +5 de Âmbar.',
    area: area3x3_6,
    run: async (u, x, y, casas) => { sfx('rune'); for (let i = 0; i < 16; i++) AR.fx.push({ k: 'proj', a: { x: cx3(x) + rand(-26, 26), y: pyc(x, y) - 90 }, b: { x: cx3(x) + rand(-18, 18), y: pyc(x, y) - 4 }, t: -i, c: i % 3 ? '#ffb040' : '#ffe8a0' }); await wait(22); shake(5);
      for (const [a, b] of casas) { const o = unidadeEm(a, b); if (o && o.lado !== u.lado) { await golpe(u, o, 0.85, true, true); if (o.hp > 0) aplicarEst3(o, 'lento', 2, 65); ambar3(5); } poeira3(cx3(a), pyc(a, b) - 4, 3, '#ffb040', { v: 1.1 }); } } },
  ambLanterna4: { quem: 'bau', formaF4: 'ambar', nm: 'Lanterna da Barca', ac: 3, pm: 20, rec: 4, alvo: 'si', d: 'A luz da lanterna no alto acende: aliados a até 3 curam 15% e perdem um estado ruim. Enche +20 de Âmbar.',
    run: async (u) => { sfx('heal'); luz3(cxu(u), cyu(u) - 20, 60, '#ffd890', 0.4);
      for (const o of AR.u) if (o.lado === 'p' && o.hp > 0 && ad(o, u) <= 3) { const h = Math.round(o.mhp * 0.15); o.hp = Math.min(o.mhp, o.hp + h); num(o, '+' + h, '#ffe080'); const ruim = ['queimando', 'lento', 'congelado', 'tonto', 'sono', 'fraco', 'enraizado', 'quebrado', 'selado', 'marcado'].find(k => o.st[k]); if (ruim) o.st[ruim] = 0;
        for (let i = 0; i < 4; i++) poeira3(cxu(o), cyu(o) - 10, 1, '#ffd890', { g: -0.05 }); }
      ambar3(20); await wait(14); } },
  ambCoro4: { quem: 'bau', formaF4: 'ambar', nm: 'Coro de Âmbar', ac: 6, pm: 40, rec: 6, alvo: 'si', d: 'SUPER: o baú e a Voz de Âmbar cantam juntos. Todo inimigo a até 4 leva mágico x1,1, mais +10% para cada 10 de Âmbar guardado (a barra esvazia).',
    run: async (u) => { const a = Math.floor(AR.ambar || 0), mult = 1.1 * (1 + Math.floor(a / 10) * 0.1); AR.ambar = 0; if (typeof corteSuper3 === 'function') await corteSuper3(u, 'CORO DE ÂMBAR'); sfx('rune'); shake(10);
      for (const o of AR.u.slice()) if (o.hp > 0 && o.lado !== u.lado && ad(o, u) <= 4) { for (let i = 0; i < 10; i++) poeira3(cxu(o), cyu(o) - 10, 1, i % 2 ? '#ffb040' : '#fff0c0', { v: 1.2 }); await golpe(u, o, mult, true, true); }
      falaArena(a >= 50 ? 'Duas vozes. O chão inteiro lembra de uma coisa que ninguém contou para ele.' : 'O baú canta. A Voz responde, de longe.'); } },
  // ---- NINHO DO VÃO ----
  ninChamado4: { quem: 'bau', formaF4: 'ninho', nm: 'Chamado do Ninho', ac: 3, pm: 14, rec: 2, alc: [0, 3], alvo: 'ali', d: 'Chama um aliado para perto do ninho. CRIATURA ou GUARDADO: cura 30% e GRITO (+dano) por 2. Outros: cura 18%.',
    run: async (u, o) => { const ch = ehChamado4(o), h = Math.round(o.mhp * (ch ? 0.3 : 0.18)); o.hp = Math.min(o.mhp, o.hp + h); num(o, '+' + h, '#8aff9a'); if (ch) { aplicarEst3(o, 'grito', 2, 100, true); num(o, 'NINHO', '#a8e070'); }
      sfx('heal'); for (let i = 0; i < 10; i++) poeira3(cxu(o), cyu(o) - 8, 1, i % 2 ? '#a8e070' : '#f0c8e0', { g: -0.04 }); await wait(12); } },
  ninAbrigo4: { quem: 'bau', formaF4: 'ninho', nm: 'Abrigo de Galhos', ac: 3, pm: 18, rec: 4, alvo: 'si', d: 'Galhos e flores cobrem quem está perto: aliados a até 3 ganham SEIVA (cura a cada vez) por 3 e VELA.',
    run: async (u) => { sfx('buff'); for (const o of AR.u) if (o.lado === 'p' && o.hp > 0 && ad(o, u) <= 3) { aplicarEst3(o, 'regen', 3, 100, true); aplicarEst3(o, 'vela', 1, 100, true); num(o, 'ABRIGO', '#a8e070'); for (let i = 0; i < 6; i++) poeira3(cxu(o), cyu(o) - 8, 1, i % 2 ? '#6aa83a' : '#f0c8e0', { g: -0.03 }); } await wait(12); } },
  ninRevoada4: { quem: 'bau', formaF4: 'ninho', nm: 'Revoada', ac: 4, pm: 20, rec: 2, alc: [1, 4], visao: true, alvo: 'ini', d: 'Os passarinhos do telhado saem todos de uma vez (mágico x0,45 por bicada). 2 bicadas, +1 para cada criatura ou Guardado de pé (até 6).',
    run: async (u, o) => { const n = Math.min(6, 2 + AR.u.filter(q => q.hp > 0 && ehChamado4(q)).length); sfx('rune');
      for (let i = 0; i < n && o.hp > 0; i++) { AR.fx.push({ k: 'proj', a: { x: cxu(u) + rand(-6, 6), y: cyu(u) - 22 }, b: { x: cxu(o) + rand(-4, 4), y: cyu(o) - 10 }, t: 0, c: i % 2 ? '#a86a3a' : '#e8c890' }); await wait(5); await golpe(u, o, 0.45, true, true); } } },
  ninPrimavera4: { quem: 'bau', formaF4: 'ninho', nm: 'Primavera do Vão', ac: 5, pm: 36, rec: 6, alvo: 'si', d: 'SUPER: o ninho floresce. O grupo todo cura 25% e ganha SEIVA por 3. Criaturas e Guardados caídos que ainda estão no campo levantam com 30%.',
    run: async (u) => { if (typeof corteSuper3 === 'function') await corteSuper3(u, 'PRIMAVERA DO VÃO'); sfx('heal'); shake(6);
      for (const o of AR.u) if (o.lado === 'p' && !o.capturado) {
        if (o.hp <= 0) { if (!ehChamado4(o)) continue; if (AR.u.some(q => q !== o && q.hp > 0 && q.x === o.x && q.y === o.y)) { const [x, y] = livrePerto3(o.x, o.y); o.x = x; o.y = y; } o.hp = Math.round(o.mhp * 0.3); o.st = {}; num(o, 'FLORESCEU', '#f0c8e0'); if (!AR.fila.includes(o)) AR.fila.push(o); }
        else { const h = Math.round(o.mhp * 0.25); o.hp = Math.min(o.mhp, o.hp + h); num(o, '+' + h, '#8aff9a'); }
        aplicarEst3(o, 'regen', 3, 100, true); for (let i = 0; i < 8; i++) poeira3(cxu(o), cyu(o) - 10, 1, i % 3 ? '#a8e070' : '#f0c8e0', { g: -0.05 }); }
      falaArena('Brota flor na pedra da arena. Ninguém plantou.'); await wait(14); } }
});

// ---------- as passivas ----------
const bastiaoDe4 = () => AR && AR.u.find(q => q.id === 'bau' && q.lado === 'p' && q.hp > 0 && q.forma6 === 'bastiao4');
{ const _dn4f = dano; dano = function (u, d, cor, o) {
  if (AR && u && u.lado === 'p' && u.hp > 0 && d > 0 && !AR._redir4) {
    const P = AR.portao4, B = P && P.u;
    if (B && B !== u && B.hp > 0 && (AR.rodada || 0) <= P.ate && ad(u, B) <= 2) { AR._redir4 = true; try { num(u, 'PORTÃO', '#8ab4e8'); return _dn4f.call(this, B, Math.max(1, Math.round(d * 0.5)), cor, o); } finally { AR._redir4 = false; } }
    const G4 = bastiaoDe4(); if (G4 && G4 !== u && ad(u, G4) <= 1) d = Math.max(1, Math.round(d * 0.85));
  }
  return _dn4f.call(this, u, d, cor, o);
}; }
{ const _am4f = ambar3; ambar3 = function (n) { if (ffAtiva4() === 'ambar' && n > 0) arguments[0] = n * 1.5; return _am4f.apply(this, arguments); }; }
{ const _ar4f = arena3; arena3 = function (cfg) { const p = _ar4f.apply(this, arguments); if (AR && ffAtiva4() === 'ambar' && typeof mocaT3 === 'function' && mocaT3()) AR.ambar = Math.min(100, (AR.ambar || 0) + 25); return p; }; }
function ninhoForte4(o) { if (!o || o.ninho4 || ffAtiva4() !== 'ninho') return; o.ninho4 = true; for (const k of ['atkF', 'atkM', 'defF', 'defM']) if (o[k]) o[k] = Math.round(o[k] * 1.25); const m0 = o.mhp; o.mhp = Math.round(o.mhp * 1.25); o.hp = Math.min(o.mhp, o.hp + (o.mhp - m0)); }
{ const _so4f = soltar; soltar = async function () { const antes = new Set(AR.u); const r = await _so4f.apply(this, arguments); try { for (const o of AR.u) if (!antes.has(o) && ehChamado4(o)) ninhoForte4(o); } catch (e) { } return r; }; }
{ const _nu4f = novaUnidade; novaUnidade = function (base, lado) { const u = _nu4f.apply(this, arguments); try { if (AR && lado === 'p' && base && (base.guardado || base.invocada) && u) ninhoForte4(u); } catch (e) { } return u; }; }

// ---------- A TELA DE ESCOLHA (como na T1 e na T2: descrição, atributos, técnicas) ----------
const ORDEM_FF4 = ['bastiao', 'ambar', 'ninho'];
const EFF4 = { idx: 0, flash: 0, part: [] };
function telaEscolhaFinal4(idx0 = 0) {
  const w = { type: 'evoFinal4', idx: idx0, pg: 0, t: 0,
    update() { this.t++;
      if (navp('left')) { this.idx = (this.idx + 2) % 3; this.pg = 0; sfx('move'); }
      if (navp('right')) { this.idx = (this.idx + 1) % 3; this.pg = 0; sfx('move'); }
      if (navp('up') || navp('down')) { this.pg = (this.pg + 1) % 2; sfx('move'); }
      EFF4.idx = this.idx;
      if (btnp('a')) { sfx('select'); closeWin(this, this.idx); }
    },
    draw() {
      const k = ORDEM_FF4[this.idx], F = FF4[k], t = this.t, L = -OXW();
      bx.fillStyle = F.fundo; bx.fillRect(L, 0, W, H);
      for (let i = 0; i < 40; i++) { const ph = ((t * 0.3 + i * 37) % 240) / 240; bx.globalAlpha = Math.sin(ph * 3.14) * 0.5; bx.fillStyle = i % 3 ? F.cor : F.cor2; bx.fillRect(Math.round(L + ((i * 53) % W)), Math.round(240 - ph * 240), 1, 2); } bx.globalAlpha = 1;
      txt('O VÃO DESPERTO', 120, 5, { align: 'center', col: '#fff4d0' });
      txt('<', 6, 60, { col: (t >> 4) & 1 ? '#ffffff' : '#8a8099' }); txt('>', 228, 60, { col: (t >> 4) & 1 ? '#ffffff' : '#8a8099' });
      // o busto com a aura
      const bu = iaq(F.pre + 'busto', 0), sp = iaq(F.pre + 'frente_abre', ((t % 190) < 7) ? 0 : 1);
      luz3(58, 72, 52, F.cor, 0.18 + Math.sin(t / 20) * 0.04);
      if (bu) { const bw = bu.width, bh = bu.height, s = Math.min(1, 96 / bw, 104 / bh); AURA_FF4[k](58, 88, t, 30, 7, 2); bx.drawImage(bu, Math.round(58 - bw * s / 2), Math.round(122 - bh * s + Math.sin(t / 30) * 1.5), Math.round(bw * s), Math.round(bh * s)); }
      else if (sp) { AURA_FF4[k](58, 88, t, 20, 6, 1.4); bx.drawImage(sp, Math.round(58 - sp.width / 2), 122 - sp.height); }
      // nome, papel, atributos (comparados com o baú de hoje)
      const x0 = 114; txt(F.nm, x0, 20, { col: F.cor }); txt(F.papel, x0, 32, { col: '#b8aecb' });
      const M = F.mult, AT = [['PV', M.mhp], ['ATQ', M.atkF], ['MAG', M.atkM], ['DEF', M.defF], ['RES', M.defM]];
      AT.forEach(([nm, v], i) => { const y = 48 + i * 13; txt(nm, x0, y, { col: '#c8d4dc' }); barra6(x0 + 26, y + 4, 70, 3, Math.min(1, (v - 0.8) / 0.8), v >= 1.4 ? F.cor : v >= 1.2 ? '#c8c0a8' : '#6a6078'); txt('x' + v.toFixed(2).replace('.', ','), 234, y, { align: 'right', col: '#8a8099' }); });
      txt('+' + M.ten + ' TEN', x0, 113, { col: '#8a8099' });
      // embaixo: página 1 = sobre + passiva; página 2 = técnicas
      box(4, 128, 232, 96, { bw: 1 });
      if (this.pg === 0) { txt(F.d, 10, 133, { w: 36, col: '#e8e0d0' }); }
      else { txt('TÉCNICAS', 10, 133, { col: F.cor }); F.tecs.forEach((q, i) => { const T = TEC3[q]; txt(T.nm, 10, 147 + i * 12, { col: '#ffffff' }); txt(T.ac + ' AÇ  ' + T.pm + ' PM', 230, 147 + i * 12, { align: 'right', col: '#8a8099' }); });
        txt(F.pas, 10, 197, { w: 36, col: F.cor }); }
      txt('< > forma   ^ v ' + (this.pg ? 'sobre' : 'técnicas') + '   A escolher', 120, 228, { align: 'center', col: '#8a8099' });
    } };
  return openWin(w);
}
// a escolha em si (com confirmação: não dá para voltar atrás)
async function escolherFormaFinal4() {
  let i = 0;
  for (;;) {
    i = await telaEscolhaFinal4(i); const F = FF4[ORDEM_FF4[i]];
    const c = await list({ x: 40, y: 92, w: 160, title: F.nm + '?', items: [{ label: 'É essa.' }, { label: 'Deixa eu ver de novo.' }], cancel: false });
    if (c === 0) return ORDEM_FF4[i];
  }
}
function aplicarFormaFinal4(k) { G.flags.formaFinal4 = k; G.flags.forma6 = FF4[k].f6; IA3F6 = null; syncForma6(); }

// ---------- a cena da evolução (chamada no fim do Cap. 8; a fala de antes e de depois fica no capítulo) ----------
function bgVaoDesperto4(t) {
  const F = FF4[ORDEM_FF4[EFF4.idx]] || FF4.bastiao, L = -OXW();
  bx.fillStyle = '#07060c'; bx.fillRect(L, 0, W, H);
  for (let i = 0; i < 70; i++) { const ph = ((t * 0.25 + i * 29) % 240) / 240; bx.globalAlpha = Math.sin(ph * 3.14) * 0.6; bx.fillStyle = i % 4 ? '#c8c0d8' : F.cor; bx.fillRect(Math.round(L + ((i * 71) % W)), Math.round(ph * 240), 1, 1); }
  bx.globalAlpha = 1; luz3(120, 160, 110, F.cor, 0.12 + Math.sin(t / 24) * 0.04);
  bx.fillStyle = '#14101c'; bx.fillRect(L, 196, W, 44);
  if (EFF4.flash > 0) { bx.globalAlpha = Math.min(1, EFF4.flash / 30); bx.fillStyle = '#fff4e0'; bx.fillRect(L, 0, W, H); bx.globalAlpha = 1; EFF4.flash--; }
}
async function vaoDesperto4() {
  const hum0 = G.humano3; G.humano3 = false;
  cena3(t => bgVaoDesperto4(t), [atorEu(120, 150)]); await fadeIn(24);
  await say('* O fundo do baú, que nunca teve fundo, abre mais um pouco. Lá de dentro não sai nada. Lá de dentro, alguma coisa ACORDA.');
  await say('[O Vão está perguntando. Não para mim. Para você. — Ele quer saber o que você vai ser quando terminar de ser baú.]', 'sis');
  cena3(t => bgVaoDesperto4(t), []);
  const k = await escolherFormaFinal4(), F = FF4[k];
  cena3(t => bgVaoDesperto4(t), [atorEu(120, 150)]);
  EFF4.idx = ORDEM_FF4.indexOf(k); EFF4.flash = 70; sfx('crit'); shake(16); await wait(24);
  aplicarFormaFinal4(k); await wait(40);
  if (k === 'bastiao') { await say('* A madeira vira pedra de baixo para cima, devagar, como maré subindo. A tampa se ergue em ameias. A fechadura fecha num portão. No alto, uma bandeira que ninguém costurou se abre sozinha.');
    await say('[BASTIÃO DO VÃO. — Muralha do Vão, Pé de Torre, Investida de Ameia e, quando for preciso, PORTÃO FECHADO. GUARDA: quem fica do seu lado apanha menos.]', 'sis'); }
  else if (k === 'ambar') { await say('* A madeira escurece, escurece, e começa a brilhar por dentro. Resina. Âmbar. E dentro do âmbar, presas como insetos, coisas pequenas: um riso, um cheiro de café, uma mão. Lembranças. As suas.');
    await say('* Em algum lugar longe, uma voz de âmbar canta uma nota. A tampa responde na mesma nota.');
    await say('[ÂMBAR DO VÃO. — Lembrança Presa, Chuva de Resina, Lanterna da Barca e, com a Voz junto, CORO DE ÂMBAR. SINTONIA: a barra de Âmbar enche mais rápido.]', 'sis'); }
  else { await say('* Da fresta da tampa brota musgo. Depois flor. Depois um telhado inteiro de tábua e folha, com uma janela redonda onde era a fechadura. Um passarinho pousa no alto, olha para você, e decide que mora aqui agora.');
    await say('[NINHO DO VÃO. — Chamado do Ninho, Abrigo de Galhos, Revoada e PRIMAVERA DO VÃO. NINHO: quem você chama nasce mais forte.]', 'sis'); }
  await say('[Na CASA DO BAÚ, "Formas do baú" ainda troca de forma. Mas essa... essa é a que o Vão lembrou.]', 'sis');
  await fadeOut(16); G.humano3 = hum0; salvar3();
  return k;
}
