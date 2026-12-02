// ================= T3: O D20 (sistema de dados estilo Baldur's Gate) — v0.6 =================
// Pedido do usuário: "uma mecânica de dados de RPG... não só em batalha, mas em diálogos e outras mecânicas também,
// como quebrar coisas para abrir passagem, com o usuário podendo clicar e girar o dado... um sistema D20".
// REGRAS (inspiradas no BG3, sem copiar nada):
//  - TESTE = d20 + bônus da PERÍCIA contra uma CD. 20 natural = sucesso crítico (+1 Inspiração); 1 natural = falha
//    crítica. VANTAGEM rola 2 e fica com o maior; DESVANTAGEM, com o menor.
//  - PERÍCIAS ligadas aos atributos da T3: Atletismo (ATQ físico), Acrobacia e Furtividade (Destreza), Vigor
//    (Tenacidade), Arcanismo (ATQ mágico), Percepção e Intuição (Leitura: a voz de âmbar ajuda o baú), Persuasão,
//    Intimidação e Enganação (PRESENÇA, que no baú vem da FAMA: power level de lore).
//  - QUEM TENTA: o jogador escolhe quem do grupo rola (cada um com seus bônus); alguns testes são só de alguém.
//  - INSPIRAÇÃO: rolar de novo um teste que falhou.
//  - O JOGADOR GIRA O DADO: A (ou toque) gira; o dado quica e para; depois mostra a conta e o resultado.
//  - NA LUTA: ATAQUE = d20 + bônus contra a CA do alvo (vantagem: costas, do alto, alvo caído; desvantagem:
//    enfraquecido, alvo no escuro); 20 = crítico x2; 1 = erro. ESTADOS = TESTE DE RESISTÊNCIA (d20 + Tenacidade contra
//    a CD). Os dadinhos da luta rolam sozinhos em cima do alvo; em Opções, "eu rolo" faz o jogador rolar os ataques.
const PERICIAS3 = {
  atletismo: { nm: 'Atletismo', at: 'atkF', d: 'força bruta: quebrar, empurrar, segurar' },
  acrobacia: { nm: 'Acrobacia', at: 'des', d: 'equilíbrio, saltos, escapar' },
  furtividade: { nm: 'Furtividade', at: 'des', d: 'passar sem ser visto' },
  vigor: { nm: 'Vigor', at: 'ten', d: 'aguentar firme' },
  arcanismo: { nm: 'Arcanismo', at: 'atkM', d: 'runas, glifos, o Vão' },
  percepcao: { nm: 'Percepção', at: 'leitura', d: 'notar o que está escondido' },
  intuicao: { nm: 'Intuição', at: 'leitura', d: 'ler as pessoas' },
  persuasao: { nm: 'Persuasão', at: 'presenca', d: 'convencer com jeito' },
  intimidacao: { nm: 'Intimidação', at: 'presenca', d: 'convencer com medo' },
  enganacao: { nm: 'Enganação', at: 'presenca', d: 'mentir bem' }
};
const FAMA3 = () => 3 + (G.flags && G.flags.c1Fim3 ? 1 : 0);
function modAtr3(m, at) {
  if (!m) return 0;
  if (at === 'presenca') return m.id === 'bau' ? FAMA3() : m.id === 'lume' ? 2 : m.id === 'rita' ? 1 : 0;
  if (at === 'leitura') return m.id === 'bau' ? 2 + (G.nomeMoca ? 2 : 0) : m.id === 'lume' ? 2 : 1;
  const v = m[at] || 0;
  if (at === 'des' || at === 'ten') return clamp(Math.round((v - 8) / 2), -1, 8);
  return clamp(Math.round((v - 30) / 9), -1, 8);
}
function bonusPericia3(m, p) {
  let b = modAtr3(m, PERICIAS3[p].at) + Math.floor((m.lv || 1) / 12);
  if (p === 'intimidacao' && m.id === 'bau' && !G.humano3) b += 2; // um baú com dentes assusta mais
  if (p === 'persuasao' && m.id === 'bau' && G.humano3) b += 1;
  if (p === 'atletismo' && m.id === 'rita') b += 1;
  return b;
}
G.inspira3 = G.inspira3 ?? 1;
G.op3 = G.op3 || (() => { try { return JSON.parse(localStorage.getItem('renasci_t3_op')) || { dadoLuta: 'auto' }; } catch (e) { return { dadoLuta: 'auto' }; } })();

// ---------- o desenho do d20 ----------
// v0.7 (pedido: "melhorar a aparência do dado"): um ICOSAEDRO de verdade em 3D (20 faces triangulares), com faces
// iluminadas, arestas douradas, brilho especular, número grande na face da frente e números pequenos nas faces de lado.
// O giro é uma cambalhota 3D que desacelera e PARA com a face do resultado virada para a tela.
// 'spin' = quanto ainda falta girar (0 = parado, face do resultado de frente). 'ang' antigo continua aceito como spin.
const ICO3 = (() => {
  const f = (1 + Math.sqrt(5)) / 2, V = [];
  for (const [a, b] of [[1, f], [-1, f], [1, -f], [-1, -f]]) { V.push([0, a, b], [a, b, 0], [b, 0, a]); }
  const F = [], d2 = (p, q) => (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2;
  for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) for (let k = j + 1; k < 12; k++) if (Math.abs(d2(V[i], V[j]) - 4) < 0.01 && Math.abs(d2(V[j], V[k]) - 4) < 0.01 && Math.abs(d2(V[i], V[k]) - 4) < 0.01) F.push([i, j, k]);
  // gira o sólido para que a face 0 fique de frente (normal = +z)
  const c = F[0].map(i => V[i]).reduce((s, p) => [s[0] + p[0], s[1] + p[1], s[2] + p[2]], [0, 0, 0]), n = Math.hypot(...c), z = c.map(v => v / n);
  const ax = [z[1], -z[0], 0], s = Math.hypot(...ax), co = z[2], an = Math.atan2(s, co), k = s ? ax.map(v => v / s) : [1, 0, 0];
  const rot = p => { const cs = Math.cos(an), sn = Math.sin(an), dot = k[0] * p[0] + k[1] * p[1] + k[2] * p[2], cr = [k[1] * p[2] - k[2] * p[1], k[2] * p[0] - k[0] * p[2], k[0] * p[1] - k[1] * p[0]]; return [0, 1, 2].map(i => p[i] * cs + cr[i] * sn + k[i] * dot * (1 - cs)); };
  const R = V.map(rot), m = Math.max(...R.map(p => Math.hypot(...p)));
  // números das faces (a 0 é o resultado; as outras, decorativas)
  return { V: R.map(p => p.map(v => v / m)), F, num: F.map((_, i) => [20, 8, 14, 2, 17, 5, 11, 19, 3, 13, 7, 16, 9, 1, 18, 6, 12, 4, 15, 10][i]) };
})();
function corRGB3(h) { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
function desenhaD20(x, y, r, num, cor, spin = 0, brilho = 0, quebra = false) {
  const rx = spin * 1.31 + 0.32, ry = spin * 0.97 - 0.42, rz = spin * 0.53 + 0.08; // pose final levemente inclinada (3/4)
  const cX = Math.cos(rx), sX = Math.sin(rx), cY = Math.cos(ry), sY = Math.sin(ry), cZ = Math.cos(rz), sZ = Math.sin(rz);
  const T = ICO3.V.map(([a, b, c]) => { let y1 = b * cX - c * sX, z1 = b * sX + c * cX; let x2 = a * cY + z1 * sY, z2 = -a * sY + z1 * cY; return [x2 * cZ - y1 * sZ, x2 * sZ + y1 * cZ, z2]; });
  const base = corRGB3(cor), L = [-0.45, -0.62, 0.64];
  const faces = ICO3.F.map((f, i) => { const P = f.map(k => T[k]); const u = [P[1][0] - P[0][0], P[1][1] - P[0][1], P[1][2] - P[0][2]], v = [P[2][0] - P[0][0], P[2][1] - P[0][1], P[2][2] - P[0][2]]; let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const ln = Math.hypot(...n); n = n.map(q => q / ln); const cz = (P[0][2] + P[1][2] + P[2][2]) / 3; if (n[2] < 0 === cz > 0) n = n.map(q => -q); return { i, P, n, z: cz }; }).filter(F => F.n[2] > 0.02).sort((a, b) => a.z - b.z);
  // sombra no chão
  bx.fillStyle = 'rgba(0,0,0,0.35)'; bx.beginPath(); bx.ellipse(x, y + r * 1.05, r * 0.85, r * 0.22, 0, 0, 7); bx.fill();
  if (brilho) luz3(x, y, r * 2.4, cor, brilho);
  for (const F of faces) {
    const dif = Math.max(0, F.n[0] * L[0] + F.n[1] * L[1] + F.n[2] * L[2]), k = 0.38 + dif * 0.78, spec = Math.pow(Math.max(0, dif), 16) * 45;
    const frenteF = F.i === 0 && spin < 0.25 && r > 12, c = base.map(v => clamp(Math.round(v * (frenteF ? 0.62 : k) + (frenteF ? 0 : spec)), 0, 255));
    bx.fillStyle = `rgb(${c[0]},${c[1]},${c[2]})`; bx.beginPath(); F.P.forEach((p, j) => j ? bx.lineTo(x + p[0] * r, y + p[1] * r) : bx.moveTo(x + p[0] * r, y + p[1] * r)); bx.closePath(); bx.fill();
    bx.strokeStyle = F.n[2] > 0.5 ? 'rgba(255,220,140,0.9)' : 'rgba(255,210,120,0.55)'; bx.lineWidth = r > 14 ? 1.2 : 0.8; bx.stroke();
    // gema: reflexo de luz no topo de cada face virada para a luz
    if (dif > 0.75 && r > 12) { const cx = (F.P[0][0] + F.P[1][0] + F.P[2][0]) / 3, cy = (F.P[0][1] + F.P[1][1] + F.P[2][1]) / 3; bx.fillStyle = 'rgba(255,255,255,0.35)'; bx.fillRect(Math.round(x + cx * r - 2), Math.round(y + cy * r - 3), 2, 1); }
  }
  // contorno escuro do sólido (leitura em pixel art)
  bx.strokeStyle = 'rgba(16,8,24,0.9)'; bx.lineWidth = 1; bx.beginPath(); const hull = faces.flatMap(F => F.P).sort((a, b) => Math.atan2(a[1], a[0]) - Math.atan2(b[1], b[0])); hull.forEach((p, j) => j ? bx.lineTo(x + p[0] * r, y + p[1] * r) : bx.moveTo(x + p[0] * r, y + p[1] * r)); bx.closePath(); bx.globalAlpha = 0.5; bx.stroke(); bx.globalAlpha = 1;
  // rachadura na falha crítica
  if (quebra && r > 12) { bx.strokeStyle = '#1a0808'; bx.lineWidth = 1; bx.beginPath(); bx.moveTo(x - r * 0.5, y - r * 0.6); bx.lineTo(x - r * 0.1, y - r * 0.1); bx.lineTo(x - r * 0.3, y + r * 0.2); bx.lineTo(x + r * 0.2, y + r * 0.6); bx.stroke(); }
  // números: o grande na face da frente; pequenos nas faces de lado (só no dado grande)
  for (const F of faces) {
    if (F.n[2] < 0.55) continue;
    const cx = (F.P[0][0] + F.P[1][0] + F.P[2][0]) / 3, cy = (F.P[0][1] + F.P[1][1] + F.P[2][1]) / 3;
    const frente = F.i === 0 && spin < 0.25, n = frente && num != null ? num : (num == null && F.i === 0 ? null : ICO3.num[F.i]);
    if (n == null) continue;
    if (frente) txt(String(n), x + cx * r, y + cy * r - (r > 18 ? 6 : r > 12 ? 5 : 4), { align: 'center', col: r > 12 ? '#ffe8a0' : '#ffffff', shadow: true, sz: r > 18 ? 1.5 : 1 });
    else if (r > 14 && F.n[2] > 0.7) txt(String(n), x + cx * r, y + cy * r - 4, { align: 'center', col: 'rgba(255,240,210,' + ((F.n[2] - 0.55) * 1.4).toFixed(2) + ')', alpha: (F.n[2] - 0.55) * 1.4 });
  }
  if (num != null && spin >= 0.25 && r <= 12) txt(String(num), x, y - 4, { align: 'center', col: '#ffffff', shadow: true });
}
// ---------- o TESTE com o dado na mão do jogador ----------
function rolarD20(opts) {
  const P = PERICIAS3[opts.pericia], m = opts.quem, b = opts.bonus ?? (m ? bonusPericia3(m, opts.pericia) : 0), cd = opts.cd;
  const rnd20 = () => 1 + Math.floor(Math.random() * 20);
  return new Promise(res => {
    const st = { fase: 'espera', t: 0, d: [rnd20(), rnd20()], ang: 0, vy: 0, y: 0, rerolou: false };
    function resolve() {
      const dd = opts.vant ? Math.max(st.d[0], st.d[1]) : opts.desv ? Math.min(st.d[0], st.d[1]) : st.d[0];
      const total = dd + b, crit = dd === 20, falhaC = dd === 1;
      return { d: dd, total, ok: crit || (!falhaC && total >= cd), crit, falhaC, bonus: b, cd };
    }
    const w = { type: 'dado', update() {
      st.t++;
      if (st.fase === 'espera') { if (btnp('a')) { st.fase = 'gira'; st.t = 0; st.vy = -5; sfx('select'); } return; }
      if (st.fase === 'gira') {
        st.ang = Math.pow(1 - st.t / 46, 2) * 9; st.y += st.vy; st.vy += 0.45; if (st.y > 0) { st.y = 0; st.vy *= -0.45; if (Math.abs(st.vy) > 1) sfx('step'); }
        if (st.t % 3 === 0 && st.t < 40) st.mostra = [rnd20(), rnd20()];
        if (st.t >= 46) { st.fase = 'fim'; st.t = 0; st.ang = 0; st.r = resolve(); for (let i = 0; i < (st.r.crit ? 28 : 12); i++) poeira3(OXW() + 120 + rand(-18, 18), 104 + rand(-18, 18), 1, st.r.crit ? '#ffe066' : st.r.ok ? '#8aff9a' : '#ff8a8a', { v: 1.4, life: 40 }); sfx(st.r.ok ? (st.r.crit ? 'crit' : 'item') : 'cancel'); if (st.r.crit) { shake(6); G.inspira3 = Math.min(4, (G.inspira3 || 0) + 1); } }
        return;
      }
      if (st.fase === 'fim' && st.t > 12) {
        if (btnp('b') && !st.r.ok && (G.inspira3 || 0) > 0 && !st.rerolou) { G.inspira3--; st.rerolou = true; st.d = [rnd20(), rnd20()]; st.fase = 'gira'; st.t = 0; st.vy = -5; st.ang = 0; sfx('rune'); return; }
        if (btnp('a')) { closeWin(this); res(st.r); }
      }
    }, draw() {
      const cx = 120, cy = 104;
      bx.fillStyle = 'rgba(6,4,14,0.72)'; bx.fillRect(-OXW(), 0, W, 240);
      box(28, 30, 184, 150, { fill: 'rgba(14,10,24,0.96)', edge: '#ffd890', bw: 1 });
      // bandeja: aro de madeira e feltro vinho, com a marca do baú
      bx.fillStyle = '#5a3a24'; bx.beginPath(); bx.ellipse(cx, cy + 22, 52, 15, 0, 0, 7); bx.fill(); bx.fillStyle = '#3a1a24'; bx.beginPath(); bx.ellipse(cx, cy + 22, 47, 12, 0, 0, 7); bx.fill();
      bx.strokeStyle = 'rgba(255,216,140,0.35)'; bx.beginPath(); bx.ellipse(cx, cy + 22, 40, 9, 0, 0, 7); bx.stroke();
      if (st.fase === 'espera') { const ph = (st.t % 60) / 60; bx.strokeStyle = `rgba(200,150,255,${0.5 * (1 - ph)})`; bx.beginPath(); bx.ellipse(cx, cy + 22, 20 + ph * 26, 5 + ph * 7, 0, 0, 7); bx.stroke(); }
      txt((opts.titulo || 'Teste') + ' · ' + P.nm, cx, 38, { align: 'center', col: '#ffd890', shadow: true });
      txt((m ? m.nome + ' ' : '') + (b >= 0 ? '+' : '') + b + ' · CD ' + cd + (opts.vant ? ' · VANTAGEM' : opts.desv ? ' · DESVANT.' : ''), cx, 50, { align: 'center', col: '#c8c0d8' });
      const dois = opts.vant || opts.desv, cor = st.fase === 'fim' ? (st.r.crit ? '#ffc030' : st.r.falhaC ? '#5a1820' : st.r.ok ? '#2f9a6a' : '#a02a3a') : '#7a3ad0', spin = st.fase === 'gira' ? st.ang : st.fase === 'espera' ? 0.6 + Math.sin(st.t / 25) * 0.25 : 0, qb = st.fase === 'fim' && st.r.falhaC;
      const nums = st.fase === 'gira' ? (st.t > 38 ? st.d : [null, null]) : st.fase === 'fim' ? st.d : [null, null];
      if (dois) { desenhaD20(cx - 25, cy + st.y, 19, nums[0], cor, spin, st.fase === 'fim' ? 0.3 : 0.1, qb); desenhaD20(cx + 25, cy + st.y * 0.8, 19, nums[1], cor, spin * 1.15, st.fase === 'fim' ? 0.3 : 0.1, qb); }
      else desenhaD20(cx, cy + st.y - 2, 28, nums[0], cor, spin, st.fase === 'fim' ? (st.r.crit ? 0.6 + Math.sin(st.t / 5) * 0.15 : 0.35) : 0.15 + Math.sin(st.t / 10) * 0.05, qb);
      if (st.fase === 'fim' && st.r.crit) for (let i = 0; i < 8; i++) { const a = i * 0.785 + st.t / 30, r1 = 30 + (st.t % 20), r2 = r1 + 6; bx.strokeStyle = 'rgba(255,224,102,0.7)'; bx.beginPath(); bx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); bx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2); bx.stroke(); }
      if (opts.motivo && st.fase !== 'fim') txt(opts.motivo, cx, 140, { align: 'center', col: '#a898b8', w: 170 });
      if (st.fase === 'espera') txt('A: girar o dado', cx, 162, { align: 'center', col: Math.floor(st.t / 20) % 2 ? '#ffffff' : '#ffe8b0', shadow: true });
      if (st.fase === 'fim') {
        const r = st.r; txt(r.d + ' ' + (r.bonus >= 0 ? '+ ' : '- ') + Math.abs(r.bonus) + ' = ' + r.total + '   ' + (r.crit ? 'SUCESSO CRÍTICO!' : r.falhaC ? 'FALHA CRÍTICA' : r.ok ? 'SUCESSO' : 'FALHA'), cx, 148, { align: 'center', col: r.ok ? '#8aff9a' : '#ff8a8a', shadow: true });
        txt(!r.ok && (G.inspira3 || 0) > 0 && !st.rerolou ? 'A: aceitar  B: rolar de novo (' + G.inspira3 + ')' : 'A: continuar' + (r.crit ? '  (+1 Inspiração)' : ''), cx, 162, { align: 'center', col: '#ffe8b0' });
      }
      txt('Inspiração ' + (G.inspira3 || 0), 206, 172, { align: 'right', col: '#ffd890' });
    } };
    openWin(w);
  });
}
async function teste3(opts) {
  let m = opts.quem;
  if (!m) {
    const L = (G.grupo3 || []).filter(q => !opts.so || opts.so.includes(q.id));
    if (L.length === 1) m = L[0];
    else { let i = -1; while (i < 0) i = await list({ x: 40, y: 60, w: 160, title: 'Quem tenta? ' + PERICIAS3[opts.pericia].nm + ' CD ' + opts.cd, items: L.map(q => ({ label: q.nome, right: (bonusPericia3(q, opts.pericia) >= 0 ? '+' : '') + bonusPericia3(q, opts.pericia) })), desc: () => PERICIAS3[opts.pericia].nm + ': ' + PERICIAS3[opts.pericia].d + '.', descY: 170 }); m = L[i]; }
  }
  return rolarD20(Object.assign({}, opts, { quem: m }));
}
// escolha com testes: a pergunta na caixa de fala; as opções numa lista (rótulo curto + o teste; a fala inteira embaixo)
async function escolhaD20(prompt, ops, who = 'n') {
  await say(prompt, who);
  const abrev = { atletismo: 'Atlet.', acrobacia: 'Acrob.', furtividade: 'Furtiv.', vigor: 'Vigor', arcanismo: 'Arcan.', percepcao: 'Perc.', intuicao: 'Intuição', persuasao: 'Persuas.', intimidacao: 'Intimid.', enganacao: 'Engan.' };
  const L = ops.map(o => ({ label: o.curto || (o.txt.length > 26 ? o.txt.slice(0, 25) + '…' : o.txt), right: o.teste ? abrev[o.teste.pericia] + ' ' + o.teste.cd : '', d: o.txt + (o.teste ? '  [Teste de ' + PERICIAS3[o.teste.pericia].nm + ', CD ' + o.teste.cd + (o.teste.vant ? ', com VANTAGEM' : '') + (o.teste.so ? '; só ' + o.teste.so.map(k => ((G.grupo3 || []).find(m => m.id === k) || { nome: k }).nome).join('/') : '') + ']' : '') }));
  let i = -1; while (i < 0) i = await list({ x: 16, y: 40, w: 208, title: 'Escolha', items: L, desc: n => L[n].d, descY: 150 });
  const o = ops[i];
  if (!o.teste) return { i, r: null };
  return { i, r: await teste3(Object.assign({ titulo: 'Teste' }, o.teste)) };
}

// ---------- NA LUTA: ataque contra CA e testes de resistência ----------
function ca3(u) { return 10 + Math.round((u.defF || 20) / 10) + (u.st.guardaPost ? 2 : 0) + (u.st.esquiva ? 2 : 0); }
function bonusAtq3(u, mag) { return Math.round(((mag ? u.atkM : u.atkF) || 30) / 10) + Math.floor((u.lv || 30) / 15) + (u.lado === 'e' ? 1 : 2); }
function dadoMini3(o, d, ok, rotulo) { AR.fx.push({ k: 'd20', x: cxu(o), y: cyu(o) - 34, d, ok, rot: rotulo, t: 0 }); }
async function rolarAtaque3(a, d, mag, longe) {
  let vant = false, desv = false;
  const v = [a.x - d.x, a.y - d.y]; if (v[0] * d.dir[0] + v[1] * d.dir[1] < 0) vant = true;
  if (alt3(a.x, a.y) > alt3(d.x, d.y)) vant = true;
  if (d.st.caido && !longe) vant = true;
  if (a.st.fraco) desv = true;
  if (longe && typeof escuro3 === 'function' && escuro3() && !iluminado3(d.x, d.y)) desv = true;
  if (vant && desv) vant = desv = false;
  const b = bonusAtq3(a, mag), cd = ca3(d);
  let r;
  if (a.lado === 'p' && !a.invocada && G.op3.dadoLuta === 'manual' && !AR.auto) r = await rolarD20({ pericia: mag ? 'arcanismo' : 'atletismo', cd, quem: a, bonus: b, vant, desv, titulo: 'Ataque contra CA', motivo: 'Acertar ' + d.nome });
  else { const r1 = 1 + Math.floor(Math.random() * 20), r2 = 1 + Math.floor(Math.random() * 20), dd = vant ? Math.max(r1, r2) : desv ? Math.min(r1, r2) : r1; r = { d: dd, total: dd + b, crit: dd === 20, falhaC: dd === 1, ok: dd === 20 || (dd !== 1 && dd + b >= cd) }; }
  dadoMini3(d, r.d, r.ok, (vant ? 'VANT ' : desv ? 'DESV ' : '') + r.total + '/' + cd);
  return r;
}
{ const _g = golpe; golpe = async function (a, d, pow, mag = false, longe = false) {
  if (!AR || AR._semDado || d.hp <= 0) return _g.apply(this, arguments);
  const r = await rolarAtaque3(a, d, mag, longe);
  if (!r.ok) { num(d, r.falhaC ? 'ERROU FEIO (1)' : 'ERROU', '#c8c0d8'); sfx('miss'); a.anim.dx = a.dir[0] * 4; await wait(10); a.anim.dx = 0; return; }
  if (r.crit) { num(d, '20! CRÍTICO', '#ffd040'); shake(6); }
  return _g.call(this, a, d, pow * (r.crit ? 2 : 1), mag, longe);
}; }
{ const _ae = aplicarEst3; aplicarEst3 = function (u, k, dur, base = 100, quiet) {
  if (!u || u.hp <= 0 || base >= 100 || !AR) return _ae.apply(this, arguments);
  const cd = 4 + Math.round(base / 7), b = Math.round(((u.ten || 8) - 8) / 2) + (u.chefe ? 5 : 0), dd = 1 + Math.floor(Math.random() * 20), ok = dd === 20 || (dd !== 1 && dd + b >= cd);
  dadoMini3(u, dd, !ok, 'RES ' + (dd + b) + '/' + cd);
  if (ok) { if (!quiet) num(u, 'RESISTIU', '#c8c0d8'); return false; }
  return _ae.call(this, u, k, dur, 100, quiet);
}; }
{ const _da = drawArena3; drawArena3 = function () {
  _da.apply(this, arguments);
  if (!AR) return;
  for (const f of AR.fx) if (f.k === 'd20') {
    const k = Math.min(1, f.t / 10), y = f.y - 6 * k, al = f.t > 30 ? Math.max(0, (40 - f.t) / 10) : 1;
    bx.globalAlpha = al; desenhaD20(f.x, y, 8, f.t < 10 ? null : f.d, f.d === 20 ? '#ffc030' : f.d === 1 ? '#5a1820' : f.ok ? '#2f9a6a' : '#a02a3a', f.t < 10 ? Math.pow((10 - f.t) / 10, 2) * 5 : 0, f.d === 20 ? 0.4 : 0);
    if (f.t >= 10) txt(f.rot, f.x, y + 9, { align: 'center', col: '#e8e0f0', shadow: true, alpha: al }); bx.globalAlpha = 1;
  }
}; }
// arena: Tensão inicial e inimigos lidos por causa de um teste de diálogo
{ const _a3 = arena3; arena3 = function (cfg) { const p = _a3.apply(this, arguments); if (AR) { if (cfg.tensao) AR.tensao = clamp((AR.tensao || 0) + cfg.tensao, 0, 100); if (cfg.lidos) for (const u of AR.u) if (u.lado === 'e') u.st.revelado = 99; } return p; }; }
// balanço do d20: o grupo agora erra às vezes; os inimigos comuns perdem 10% da vida para compensar
{ const _nu = novaUnidade; novaUnidade = function (base, lado, x, y) { const u = _nu.apply(this, arguments); if (lado === 'e' && !u.chefe) { u.mhp = u.hp = Math.round(u.mhp * 0.9); } return u; }; }
