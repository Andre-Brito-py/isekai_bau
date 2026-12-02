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
function desenhaD20(x, y, r, num, cor, ang = 0, brilho = 0) {
  bx.save(); bx.translate(x, y); bx.rotate(ang);
  const P = []; for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + i * Math.PI / 3; P.push([Math.cos(a) * r, Math.sin(a) * r]); }
  const poli = (L, dx = 0, dy = 0) => { bx.beginPath(); L.forEach(([a, b], i) => i ? bx.lineTo(a + dx, b + dy) : bx.moveTo(a + dx, b + dy)); bx.closePath(); };
  bx.fillStyle = '#1a1424'; poli(P, 1, 2); bx.fill();
  bx.fillStyle = cor; poli(P); bx.fill();
  const T = [[0, -r * 0.55], [r * 0.48, r * 0.3], [-r * 0.48, r * 0.3]];
  bx.fillStyle = 'rgba(255,255,255,0.16)'; poli(T); bx.fill();
  bx.strokeStyle = 'rgba(20,10,30,0.55)'; bx.lineWidth = 1; poli(T); bx.stroke();
  for (let i = 0; i < 6; i++) { const t = T[[0, 1, 1, 2, 2, 0][i]]; bx.beginPath(); bx.moveTo(P[i][0], P[i][1]); bx.lineTo(t[0], t[1]); bx.stroke(); }
  bx.strokeStyle = 'rgba(255,255,255,0.5)'; poli(P); bx.stroke();
  bx.restore();
  if (brilho) luz3(x, y, r * 2.2, cor, brilho);
  if (num != null) txt(String(num), x, y - (r > 12 ? 5 : 4), { align: 'center', col: '#ffffff', shadow: true, sz: r > 18 ? 1.5 : 1 });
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
        st.ang += 0.5 * (1 - st.t / 46); st.y += st.vy; st.vy += 0.45; if (st.y > 0) { st.y = 0; st.vy *= -0.45; if (Math.abs(st.vy) > 1) sfx('step'); }
        if (st.t % 3 === 0 && st.t < 40) st.mostra = [rnd20(), rnd20()];
        if (st.t >= 46) { st.fase = 'fim'; st.t = 0; st.r = resolve(); sfx(st.r.ok ? (st.r.crit ? 'crit' : 'item') : 'cancel'); if (st.r.crit) { shake(6); G.inspira3 = Math.min(4, (G.inspira3 || 0) + 1); } }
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
      txt((opts.titulo || 'Teste') + ' · ' + P.nm, cx, 38, { align: 'center', col: '#ffd890', shadow: true });
      txt((m ? m.nome + ' ' : '') + (b >= 0 ? '+' : '') + b + '   ·   CD ' + cd + (opts.vant ? '   ·   VANTAGEM' : opts.desv ? '   ·   DESVANTAGEM' : ''), cx, 50, { align: 'center', col: '#c8c0d8' });
      const dois = opts.vant || opts.desv, cor = st.fase === 'fim' ? (st.r.crit ? '#ffd040' : st.r.falhaC ? '#6a1a24' : st.r.ok ? '#3a8a5a' : '#8a2a3a') : '#7a3ac8';
      const nums = st.fase === 'gira' ? (st.mostra || st.d) : st.fase === 'fim' ? st.d : [null, null];
      if (dois) { desenhaD20(cx - 24, cy + st.y, 20, nums[0], cor, st.ang, st.fase === 'fim' ? 0.3 : 0); desenhaD20(cx + 24, cy + st.y * 0.8, 20, nums[1], cor, -st.ang * 0.8, st.fase === 'fim' ? 0.3 : 0); }
      else desenhaD20(cx, cy + st.y, 24, nums[0], cor, st.ang, st.fase === 'fim' ? 0.4 : 0.15 + Math.sin(st.t / 10) * 0.05);
      if (opts.motivo && st.fase !== 'fim') txt(opts.motivo, cx, 140, { align: 'center', col: '#a898b8', w: 170 });
      if (st.fase === 'espera') txt('A: girar o dado', cx, 162, { align: 'center', col: Math.floor(st.t / 20) % 2 ? '#ffffff' : '#ffe8b0', shadow: true });
      if (st.fase === 'fim') {
        const r = st.r; txt(r.d + ' ' + (r.bonus >= 0 ? '+ ' : '- ') + Math.abs(r.bonus) + ' = ' + r.total + '   ' + (r.crit ? 'SUCESSO CRÍTICO!' : r.falhaC ? 'FALHA CRÍTICA' : r.ok ? 'SUCESSO' : 'FALHA'), cx, 148, { align: 'center', col: r.ok ? '#8aff9a' : '#ff8a8a', shadow: true });
        txt(!r.ok && (G.inspira3 || 0) > 0 && !st.rerolou ? 'A: aceitar · B: Inspiração (' + G.inspira3 + ')' : 'A: continuar' + (r.crit ? '  (+1 Inspiração)' : ''), cx, 162, { align: 'center', col: '#ffe8b0' });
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
    bx.globalAlpha = al; desenhaD20(f.x, y, 8, f.t < 10 ? 1 + ((f.t * 7) % 20) : f.d, f.d === 20 ? '#ffd040' : f.d === 1 ? '#6a1a24' : f.ok ? '#3a7a5a' : '#7a2a3a', f.t < 10 ? f.t * 0.6 : 0);
    if (f.t >= 10) txt(f.rot, f.x, y + 9, { align: 'center', col: '#e8e0f0', shadow: true, alpha: al }); bx.globalAlpha = 1;
  }
}; }
// arena: Tensão inicial e inimigos lidos por causa de um teste de diálogo
{ const _a3 = arena3; arena3 = function (cfg) { const p = _a3.apply(this, arguments); if (AR) { if (cfg.tensao) AR.tensao = clamp((AR.tensao || 0) + cfg.tensao, 0, 100); if (cfg.lidos) for (const u of AR.u) if (u.lado === 'e') u.st.revelado = 99; } return p; }; }
// balanço do d20: o grupo agora erra às vezes; os inimigos comuns perdem 10% da vida para compensar
{ const _nu = novaUnidade; novaUnidade = function (base, lado, x, y) { const u = _nu.apply(this, arguments); if (lado === 'e' && !u.chefe) { u.mhp = u.hp = Math.round(u.mhp * 0.9); } return u; }; }
