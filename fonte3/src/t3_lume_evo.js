// ================= A EVOLUÇÃO DA LUME NA T3 (herança da T2) =================
// Pedido do usuário: "a forma da lume está também na herança para a próxima temporada?". A T2 já mandava evoLume no código
// de herança e os números (PV, MAG...) já vinham na ficha do grupo, mas a T3 ignorava o resto. Agora:
//  - À NOITE o Lustre da Lume é o lustre EVOLUÍDO da T2 (Alvorada: aro de sol e cristais; Lareira: fogão de cobre), não o
//    lustre do jogo 1. Nome na luta: "Lume-Alvorada" / "Lume-Lareira".
//  - PASSIVOS da T2: Alvorada = a luz dela bate 20% mais; Lareira = no começo da vez dela, quem estiver a até 3 cura 3%.
//  - TÉCNICAS da T2 (TEC3, filtradas por evoLume): Raio da Alvorada / Lareira Viva. E o VERSO NOVO, se ela ganhou no show
//    do Cap. 8 (flag c8Verso).
//  Sem evolução na herança (ou sem save da T2) nada muda.
const evoLume3 = () => (G.her2 && G.her2.evoLume) || null;
const NOME_EVOL3 = { lareira: 'Lume-Lareira', alvorada: 'Lume-Alvorada' };
const OBJL3 = {}, O8L3 = (k, f) => OBJL3[k] || (OBJL3[k] = f());
function rostoLume(P, cx, cy, f) {      // o rostinho do lustre do jogo 1: olhos grandes com brilho, pálpebra, bochecha rosada
  const pisca = f % 16 === 15;
  for (const s of [-1, 1]) { const ex = cx + s * 3 + (s > 0 ? 0 : -1);
    if (pisca) { P.rect(ex - 1, cy + 1, 3, 1, '#2a1418'); continue; }
    P.rect(ex - 1, cy - 1, 3, 1, '#2a1418'); P.rect(ex - 1, cy, 3, 2, '#3a1a26'); P.p(ex, cy, '#ffffff'); }
  P.rect(cx - 7, cy + 2, 2, 1, '#ff8a9a'); P.rect(cx + 5, cy + 2, 2, 1, '#ff8a9a');
  P.p(cx - 1, cy + 3, '#7a2a2a'); P.p(cx, cy + 3, '#7a2a2a');
}
function chamaVela(P, x, y, f, cores) { const h = [4, 6, 4, 5][f % 4], sw = [0, 1, 0, -1][f % 4]; P.poly([[x - 1, y], [x + sw, y - h], [x + 2, y]], cores[0]); P.rect(x, y - 2, 1, 2, cores[1]); P.p(x, y - 1, cores[2]); }
// tamanho do lustre do jogo 1 (24x48): as formas novas ficam em 32x48, quase o mesmo porte
// rosto do lustre por direção: frente = rostoLume; lado = um olho e a bochecha virados; costas = fecho e laço
function rostoDir8(P, cx, cy, f, dir) {
  if (!dir || dir === 'down') return rostoLume(P, cx, cy, f);
  if (dir === 'up') {
    P.rect(cx - 1, cy - 7, 3, 2, '#c89a30'); P.p(cx, cy - 7, '#ffe090');                 // fecho de latão no alto do globo
    for (let y = -5; y <= 5; y++) P.p(cx, cy + y, y % 2 ? '#b07a6a' : '#c8907a');         // a costura do globo
    P.p(cx - 3, cy - 3, '#ffffff');                                                        // um brilho só (é a nuca)
    P.poly([[cx - 4, cy + 4], [cx - 1, cy + 5], [cx - 4, cy + 7]], '#e86a8a'); P.poly([[cx + 4, cy + 4], [cx + 1, cy + 5], [cx + 4, cy + 7]], '#e86a8a');   // laço
    P.rect(cx - 1, cy + 4, 3, 2, '#c84a6a'); P.p(cx - 3, cy + 5, '#ffb0c8'); P.p(cx + 3, cy + 5, '#ffb0c8');
    P.line(cx - 1, cy + 6, cx - 2, cy + 9, '#c84a6a'); P.line(cx + 1, cy + 6, cx + 2, cy + 9, '#c84a6a');
    return;
  }
  const sg = dir === 'right' ? 1 : -1, ex = cx + sg * 4, pisca = f % 16 === 15;
  if (pisca) P.rect(ex - 1, cy + 1, 3, 1, '#2a1418');
  else { P.rect(ex - 1, cy - 1, 3, 1, '#2a1418'); P.rect(ex - 1, cy, 3, 2, '#3a1a26'); P.p(ex + (sg > 0 ? 1 : -1), cy, '#ffffff'); }
  P.rect(ex - (sg > 0 ? 1 : 0), cy + 2, 2, 1, '#ff8a9a');
  P.p(cx + sg * 6, cy + 3, '#7a2a2a');
}
function lustreEvoArt(ev, f, dir = 'down') { const k = 'le' + ev + (f % 4) + dir; return O8L3(k, () => {
  // dir (pedido do usuário: costas e lado no mapa): de LADO o aro e os braços encolhem (perspectiva) e o rosto vai para o
  // lado em que ela olha (um olho só); de COSTAS não tem rosto: o fecho de latão e um laço de fita atrás do globo
  const P = new Pix(32, 48), b = [0, 1, 1, 0][f % 4], cx = 16, lado = dir === 'left' || dir === 'right', sa = lado ? 0.55 : 1;
  if (ev === 'lareira') {
    // LAREIRA: um lustre-fogão de ferro e latão, gordinho e quente: o rosto no globo de cobre, um fogo de verdade na
    // barriga, velas grossas, um cachecol tricotado e berloques de brasa.
    const Cu = ['#8a3a14', '#c8641e', '#f09a30', '#ffc860', '#fff0b8'], Fe = ['#1e1418', '#2e2228', '#40323a', '#56464e', '#6e5c64'], Lt = ramp('#c89a30');
    P.line(cx, 0, cx, 3, '#4a4450');
    P.rect(cx - 2, 4 + b, 5, 3, Fe[2]); P.rect(cx - 3, 6 + b, 7, 1, Lt[3]); P.p(cx + (f % 2), 2 + b, '#b8b0c0');
    for (const s of [-1, 1]) {
      for (let t = 0; t <= 9; t++) { const x = cx + s * Math.round((6 + t) * sa), y = 16 + b - Math.round(Math.sin(t / 9 * Math.PI) * 3) - (t > 7 ? (t - 7) * 2 : 0); P.p(x, y, Lt[t % 3 + 1]); P.p(x, y + 1, Lt[1]); }
      const vx = cx + s * Math.round(14 * sa), vy = 7 + b; P.rect(vx - 2, vy + 5, 5, 1, Lt[2]); P.rect(vx - 1, vy, 3, 5, '#f4ecdc'); P.p(vx + 1, vy + 1, '#d8ccb8'); P.p(vx - 1, vy + 2, '#fffaf0');
      chamaVela(P, vx, vy, f + vx, ['#ff8a30', '#ffd070', '#fff8c0']);
    }
    P.ball(cx, 13 + b, 8, 7, Cu, { amb: 0.35 }); P.rect(cx - 7, 7 + b, 15, 1, Lt[3]);
    rostoDir8(P, cx, 13 + b, f, dir);
    for (let x = cx - 7; x <= cx + 7; x++) { const y = 20 + b; P.rect(x, y, 1, 2, (x >> 1) % 2 ? '#d84a2a' : '#f08a3a'); }
    const pt = [0, 1, 1, 0][f % 4]; P.poly([[cx + 4, 21 + b], [cx + 9 + pt, 26 + b], [cx + 7, 27 + b], [cx + 2, 22 + b]], (x, y) => (x + y) % 3 ? '#d84a2a' : '#f08a3a');
    P.poly([[cx - 7, 22 + b], [cx + 7, 22 + b], [cx + 6, 33 + b], [cx - 6, 33 + b]], (x, y) => P.tone(Fe, 0.75 - (x - cx + 7) / 22, x, y));
    P.rect(cx - 4, 26 + b, 8, 5, '#3a0e08'); P.rect(cx - 4, 25 + b, 8, 1, Fe[4]);
    for (let i = 0; i < 3; i++) { const hh = [3, 4, 2, 4][(f + i) % 4]; P.poly([[cx - 4 + i * 3, 30 + b], [cx - 3 + i * 3, 30 + b - hh], [cx - 1 + i * 3, 30 + b]], i === 1 ? '#ffd070' : '#ff8a30'); }
    P.rect(cx - 3, 30 + b, 6, 1, '#6a3a1a'); P.p(cx - 2, 29 + b, '#ffd070');
    P.rect(cx - 7, 33 + b, 15, 2, Lt[2]); P.rect(cx - 7, 33 + b, 15, 1, Lt[4]);
    for (const [dx, L] of [[-5, 2], [0, 5], [5, 2]]) { P.line(cx + dx, 35 + b, cx + dx, 35 + b + L, Lt[1]); P.ball(cx + dx, 37 + b + L, 1.6, 2, ['#7a2a0a', '#c8501a', '#ff8a30', '#ffc870', '#fff0c0']); }
  } else {
    // ALVORADA: um lustre de cristal ao amanhecer: um aro de sol nascendo atrás, o globo de pérola rosada com o rosto,
    // a lua crescente de ouro no alto, velas finas de chama clara, fios de contas de vidro com gotas de todas as cores.
    const Ag = ramp('#a8b0c8');
    P.line(cx, 0, cx, 2, '#9aa0b8');
    for (let y = -15; y <= 15; y++) for (let x = -15; x <= 15; x++) { const d = Math.hypot(x / sa, y * 1.1); if (d > 11.5 && d < 12.8) P.p(cx + x, 14 + b + y, (x + y + f) % 4 ? '#ffe8b0' : '#ffffff'); }
    for (let a = 0; a < 12; a++) { const an = a / 12 * Math.PI * 2 + f * 0.13, r1 = a % 2 ? 16 : 14.5; for (let t = 13.5; t <= r1; t++) P.p(Math.round(cx + Math.cos(an) * t * sa), Math.round(14 + b + Math.sin(an) * t * 0.92), a % 3 === 0 ? '#ffffff' : a % 2 ? '#ffd8a8' : '#c8ecff'); }
    for (const s of [-1, 1]) {
      for (let t = 0; t <= 10; t++) { const x = cx + s * Math.round((5 + t) * sa), y = 18 + b - Math.round(Math.sin(t / 10 * Math.PI) * 5); P.p(x, y, Ag[3]); }
      const vx = cx + s * Math.round(15 * sa), vy = 9 + b; P.rect(vx - 1, vy + 5, 3, 1, Ag[3]); P.rect(vx, vy, 1, 5, '#f4f6ff'); chamaVela(P, vx, vy, f + vx, ['#ffc060', '#fff4c8', '#ffffff']);
    }
    for (let y = -3; y <= 3; y++) for (let x = -3; x <= 3; x++) if (x * x + y * y <= 9 && (x - 2) * (x - 2) + (y + 1) * (y + 1) > 5) P.p(cx - 1 + x, 4 + b + y, x < -1 ? '#ffe090' : '#e8b040');
    P.p(cx + 3, 2 + b, '#ffffff');
    P.ball(cx, 14 + b, 8, 7, ['#c87a6a', '#f0a890', '#ffd8b8', '#fff2e0', '#ffffff'], { amb: 0.42 });
    P.p(cx - 5, 9 + b, '#ffffff'); P.p(cx - 4, 9 + b, '#ffffff');
    rostoDir8(P, cx, 14 + b, f, dir);
    P.rect(cx - 7, 21 + b, 15, 1, Ag[3]); P.rect(cx - 7, 22 + b, 15, 1, Ag[1]);
    const cores = [['#c8e0ff', '#8ab8e8'], ['#ffd0e0', '#e898b8'], ['#fff0b0', '#e8c060'], ['#bff0ff', '#6ac0e0']];
    [[-6, 3], [-2, 7], [2, 7], [6, 3]].forEach(([dx, L], i) => { const x = cx + dx; for (let y = 0; y < L; y += 2) P.p(x, 23 + b + y, '#f4f8ff'); const c = cores[(i + f) % 4]; P.ball(x, 24 + b + L, 1.5, 2, [c[1], c[1], c[0], '#ffffff', '#ffffff']); P.p(x, 26 + b + L, c[1]); });
    P.ball(cx, 37 + b, 1.6, 3, ['#a8b0c8', '#c8d0e8', '#e8f0ff', '#ffffff', '#ffffff']); P.line(cx, 23 + b, cx, 34 + b, '#e8eef8');
    for (let i = 0; i < 2; i++) { const an = (f * 0.7 + i * 3.1), x = Math.round(cx + Math.cos(an) * 14 * sa), y = Math.round(20 + b + Math.sin(an) * 10); P.p(x, y, '#ffffff'); P.p(x - 1, y, '#bff0ff'); P.p(x + 1, y, '#bff0ff'); P.p(x, y - 1, '#bff0ff'); P.p(x, y + 1, '#bff0ff'); }
  }
  return P.outline().canvas(); }); }

// ---------- o Lustre noturno vira o lustre evoluído ----------
{ const _sl = sprLustre3; sprLustre3 = function (t, st, u) { const ev = evoLume3(); if (ev) return lustreEvoArt(ev, Math.floor(t / 8), 'down'); return _sl.apply(this, arguments); }; }
{ const _a3L = arena3; arena3 = function (cfg) {
  const p = _a3L.apply(this, arguments);
  const ev = evoLume3();
  if (AR && ev) for (const u of AR.u) if (u.id === 'lume' && u.lado === 'p') { u.evoLume = ev; u.nome = u.lustre ? NOME_EVOL3[ev] + ' (Lustre)' : NOME_EVOL3[ev]; }
  return p;
}; }
// ---------- passivos ----------
{ const _gL = golpe; golpe = async function (a, d, pow, mag = false, longe = false) {
  if (a && a.id === 'lume' && a.evoLume === 'alvorada' && TIPO3 === 'luz') pow *= 1.2;
  return _gL.call(this, a, d, pow, mag, longe);
}; }
{ const _mvL = menuVez3; menuVez3 = async function (u) {
  if (u && u.lado === 'p' && AR && u._vezL3 !== AR.rodada) {
    u._vezL3 = AR.rodada;
    if (u.st && u.st.aquecido > 0) { u.st.aquecido--; const h = Math.round(u.mhp * 0.06); u.hp = Math.min(u.mhp, u.hp + h); num(u, '+' + h + ' AQUECIDO', '#ffc070'); }
    if (u.id === 'lume' && u.evoLume === 'lareira') for (const o of AR.u) if (o.lado === 'p' && o.hp > 0 && ad(o, u) <= 3) { const h = Math.round(o.mhp * 0.03); if (h > 0 && o.hp < o.mhp) { o.hp = Math.min(o.mhp, o.hp + h); num(o, '+' + h, '#ffc070'); } }
  }
  return _mvL.apply(this, arguments);
}; }
// ---------- técnicas da evolução (e o Verso Novo) ----------
Object.assign(TEC3, {
  lareiraViva: { quem: 'lume', evoLume: 'lareira', lv: 1, nm: 'Lareira Viva', ac: 5, pm: 40, rec: 4, alvo: 'si', d: 'Cura 25% de quem estiver a até 3, tira os males e deixa AQUECIDO (cura 6% no começo da vez, 3 vezes).',
    run: async (u) => { sfx('heal'); shake(3); for (const o of AR.u) if (o.lado === 'p' && o.hp > 0 && ad(o, u) <= 3) { limparEst3(o); const h = Math.round(o.mhp * 0.25); o.hp = Math.min(o.mhp, o.hp + h); o.st.aquecido = 3; num(o, '+' + h, '#ffc070'); for (let i = 0; i < 5; i++) poeira3(cxu(o) + rand(-6, 6), cyu(o) - rand(0, 14), 1, '#ffb040'); } } },
  raioAurora: { quem: 'lume', evoLume: 'alvorada', lv: 1, nm: 'Raio da Alvorada', ac: 5, pm: 36, rec: 3, alvo: 'si', d: 'A estrela da manhã: luz em todo inimigo a até 5; x1,5 nas criaturas do escuro e do frio.',
    run: async (u) => { TIPO3 = 'luz'; shake(6); sfx('rune'); for (const o of AR.u.slice()) if (o.hp > 0 && o.lado !== u.lado && ad(o, u) <= 5) { const esc = o.escuro || o.frio || /sombra|friagem|geada|fuligem|apagador/i.test(o.id || ''); await golpe(u, o, esc ? 1.5 : 1.0, true, true); } TIPO3 = 'fisico'; } },
  versoNovo: { quem: 'lume', flagHer: 'c8Verso', lv: 1, nm: 'Verso Novo', ac: 4, pm: 30, rec: 4, alvo: 'si', d: 'O verso que ela ganhou no show: aliados a até 3 batem mais por 3 rodadas e o grupo ganha 20 de Tensão.',
    run: async (u) => { sfx('buff'); for (const o of AR.u) if (o.lado === 'p' && o.hp > 0 && ad(o, u) <= 3) aplicarEst3(o, 'grito', 3); tensao3(20); } }
});
{ const _td = tecsDe3; tecsDe3 = function (u) {
  return _td.apply(this, arguments).filter(k => { const T = TEC3[k]; if (T.evoLume && T.evoLume !== evoLume3()) return false; if (T.flagHer && !(G.her2 && G.her2.flags && G.her2.flags[T.flagHer])) return false; return true; });
}; }
