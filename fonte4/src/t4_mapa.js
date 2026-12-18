// ================= T4: O MAPA (menu > Mapa, como na T2) =================
// Pedido: "não tem o mapa que havíamos combinado, como na T2". Duas abas, como o mapa da T2:
//  AQUI: o mapa onde o baú está, desenhado tile a tile (ruas, rio, prédios com a cor do telhado, árvores), com VOCÊ piscando,
//        o "!" dourado onde a história continua (ou na SAÍDA que leva até lá, se for em outro mapa), e a lista dos lugares
//        e saídas (cima/baixo escolhe; o lugar escolhido pisca no mapa).
//  O MUNDO: o pergaminho dos reinos (o mesmo da T3); o Reino do Baú e os lugares já visitados acesos, os outros "???";
//        o "!" no reino onde a história continua.
// Abre pelo menu (X ou o botão ☰) > Mapa. Esquerda/direita troca a aba.

const COR_T4M = { h: '#6e8c3c', v: '#5a506e', B: '#503c38', L: '#ff5a1e', T: '#1e501e', k: '#e6ecf4', g: '#aad2eb', q: '#5aaabe', ',': '#9a94a6', ';': '#5a8c48', t: '#8c6a48', p: '#c4b8a0', '=': '#6e646e', '.': '#9a7048', '~': '#3a6496', '#': '#3a3a44', X: '#3c323c', r: '#504646', W: '#2e5a2a', s: '#e0d4b0' };
const MUNDO4 = [
  { id: 'reino', nm: 'O Reino do Baú', x: 0.30, y: 0.52, g: 'reino4', tem: () => true, d: () => 'A sua nação: a Capital, o Porto, o Mercado das Lanternas, as Embaixadas, as Vilas, a Fronteira Leste e o Vão de Baixo.' },
  { id: 'norte', nm: 'O Norte · a Alcateia', x: 0.40, y: 0.13, g: 'norte4', tem: () => !!G.flags.norteVisto4, d: () => 'Neve, lobos e a Pele Velha. A Estação manda carroça até a fronteira.' },
  { id: 'forja', nm: 'Fundo-de-Forja', x: 0.09, y: 0.24, g: 'forja4', tem: () => !!G.flags.forjaVista4, d: () => 'A cidade dos anões, debaixo da montanha. A Estação manda carroça até a Boca.' },
  { id: 'auren', nm: 'Auren', x: 0.56, y: 0.50, tem: () => true, longe: true, d: () => 'A capital das lanternas, hoje da Regência. Ainda não há motivo para ir.' },
  { id: 'salgema', nm: 'Salgema', x: 0.86, y: 0.42, tem: () => !!G.flags.visto_salgema, longe: true, d: () => 'A costa do sal.' },
  { id: 'vidro', nm: 'Floresta de Vidro', x: 0.14, y: 0.84, tem: () => !!G.flags.visto_vidro, longe: true, d: () => 'Onde nenhuma chama entra.' },
  { id: 'sul', nm: 'Rota do Sul', x: 0.62, y: 0.88, tem: () => !!G.flags.visto_sul, longe: true, d: () => 'Desertos e caravanas.' }
];
const ESTRADAS4 = [['reino', 'norte'], ['reino', 'forja'], ['reino', 'auren'], ['auren', 'salgema'], ['reino', 'vidro'], ['auren', 'sul']];

// onde a história continua: mapa e posição (ou null)
function alvoHist4() {
  const H = histT4_4(); if (!H || !H.ks) return null;
  const grupos = [REINO4.grupo || 'reino4'].concat(Object.keys(GRUPO12).filter(g => /4$/.test(g) && g !== REINO4.grupo));
  for (const g of grupos) for (const mk of GRUPO12[g] || []) { const d = CIDADES12[mk]; if (!d) continue;
    for (const s of d.spots || []) if (s.ks && s.ks.some(q => H.ks.includes(q))) return { H, mapa: mk, g, x: s.x + (s.w || 1) / 2, y: s.y };
    for (const n of d.npcs || []) if (n.ks && n.ks.some(q => H.ks.includes(q))) return { H, mapa: mk, g, x: n.x + 0.5, y: n.y }; }
  return { H, mapa: null };
}
// qual saída deste mapa leva (pelo caminho mais curto) até o mapa do alvo
function saidaPara4(de, para) {
  if (!para || de === para) return null; const prev = { [de]: null }, q = [de];
  while (q.length) { const a = q.shift(); if (a === para) break; const d = CIDADES12[a]; if (!d) continue; for (const s of d.saidas || []) if (s.para && !(s.para in prev)) { prev[s.para] = [a, s]; q.push(s.para); } }
  if (!(para in prev)) return null; let n = para; while (prev[n] && prev[n][0] !== de) n = prev[n][0]; return prev[n] ? prev[n][1] : null;
}
function miniMapa4(mp, s) {
  const d = CIDADES12[mp], k = 'mm4' + mp + 's' + s; if (A3[k]) return A3[k];
  const c = mk(d.w * s, d.h * s), x = c.getContext('2d');
  for (let j = 0; j < d.h; j++) { const row = d.rows[j] || ''; for (let i = 0; i < d.w; i++) { const ch = row[i] || '#'; x.fillStyle = COR_T4M[ch] || '#3a3a44'; x.fillRect(i * s, j * s, s, s); } }
  for (const o of d.deco || []) if (o.k === 'arvore' || o.k === 'pinheiro') { x.fillStyle = '#244a22'; x.fillRect(o.x * s, o.y * s, s, s); }
  for (const p of d.pr || []) { const cor = (COR_PRED12[p.e] || ['#6a4a3a'])[0]; x.fillStyle = sombra5(cor, 1.15); x.fillRect(p.x * s, p.y * s, p.w * s, p.h * s); x.fillStyle = sombra5(cor, 0.7); x.fillRect(p.x * s, (p.y + p.h) * s - Math.max(1, s >> 1), p.w * s, Math.max(1, s >> 1));
    if (p.porta != null) { x.fillStyle = '#f0e0b0'; x.fillRect(p.porta * s, (p.y + p.h) * s - 1, s, 1); } }
  for (const sd of d.saidas || []) { x.fillStyle = '#e8c050'; x.fillRect(sd.x * s, sd.y * s, sd.w * s, sd.h * s); }
  x.strokeStyle = 'rgba(0,0,0,0.6)'; x.strokeRect(0.5, 0.5, c.width - 1, c.height - 1);
  return A3[k] = c;
}
function lugares4(mk) {
  const d = CIDADES12[mk], L = [], vistos = new Set();
  for (const s of d.spots || []) { if (!s.nome || vistos.has(s.nome)) continue; vistos.add(s.nome); L.push({ nm: s.nome, x: s.x, y: s.y, w: s.w || 1, h: 1, tipo: 'lugar', ks: s.ks }); }
  for (const p of d.pr || []) if (p.nome && p.nome !== 'Casa' && p.porta == null && !vistos.has(p.nome)) { vistos.add(p.nome); L.push({ nm: p.nome, x: p.x, y: p.y, w: p.w, h: p.h, tipo: 'predio' }); }
  for (const s of d.saidas || []) L.push({ nm: '→ ' + (s.nome || '?'), x: s.x, y: s.y, w: s.w, h: s.h, tipo: 'saida', para: s.para });
  return L;
}
function descLugar4(L, mk) {
  if (!L) return ''; if (L.tipo === 'saida') return L.para ? 'Saída para: ' + ((CIDADES12[L.para] || {}).nm || L.nm.slice(2)) + '.' : 'Uma saída.';
  const op = L.ks && opsReino4().concat(typeof opsRegiao4 === 'function' ? opsRegiao4(REINO4.grupo || 'reino4') : []).find(o => L.ks.includes(o.k));
  return op && op.d ? op.d : L.tipo === 'predio' ? 'Um prédio da cidade.' : 'Um lugar para ver de perto.';
}
function telaMapa4() {
  return new Promise(res => {
    const grupo = REINO4.grupo || 'reino4', mp = CID12.ult[grupo] || (GRUPO12[grupo] || ['capital'])[0], d = CIDADES12[mp]; if (!d) { res(); return; }
    const pos = CID12.pos[mp] || [d.chega[0] * 16 + 8, d.chega[1] * 16 + 8], LV = lugares4(mp), A = alvoHist4();
    const alvoAqui = A && A.mapa === mp ? [A.x, A.y] : A && A.mapa ? (() => { const s = saidaPara4(mp, A.mapa); return s ? [s.x + s.w / 2, s.y + s.h / 2] : null; })() : null;
    const MV = MUNDO4.filter(m => m.tem() || !m.longe || true);
    const noMundo = A && A.g ? (MUNDO4.find(m => m.g === A.g) || {}).id : null;
    let aba = 0, sel = Math.max(0, LV.findIndex(l => l.ks && A && A.H && l.ks.some(q => A.H.ks.includes(q)))), selM = Math.max(0, MV.findIndex(m => m.g === grupo)), t = 0;
    const w = { type: 'mapa4',
      update() { t++; const n = aba === 0 ? LV.length : MV.length;
        if (btnp('left') || btnp('right')) { aba = 1 - aba; sfx('select'); }
        if (n && navp('up')) { if (aba === 0) sel = (sel + n - 1) % n; else selM = (selM + n - 1) % n; sfx('move'); }
        if (n && navp('down')) { if (aba === 0) sel = (sel + 1) % n; else selM = (selM + 1) % n; sfx('move'); }
        if (btnp('b') || btnp('a') || btnp('menu')) { sfx('cancel'); closeWin(this); res(); } },
      draw() { try { this._d(); } catch (e) { console.error('mapa4', e); bx.globalAlpha = 1; } },
      _d() {
        dimTela7(); const { Wd, Hd, X, Y } = moldura7();
        bx.fillStyle = '#0e0a1a'; bx.fillRect(X + 2, Y + 2, Wd - 4, Hd - 4); box(X, Y, Wd, Hd);
        let ax = X + 8; ['AQUI', 'O MUNDO'].forEach((nm, j) => { const wv = lineW(rich(nm)) + 12, on = j === aba; box(ax, Y + 6, wv, 15, { fill: on ? 'rgba(255,122,168,0.25)' : 'rgba(20,16,36,0.9)', edge: on ? UIC.accent : '#4a4258', bw: 1 }); txt(nm, ax + 6, Y + 9, { col: on ? '#ffffff' : '#8a8099' }); ax += wv + 4; });
        const sub = aba === 0 ? d.nm + ' · ' + horaFmt3() : horaFmt3(); txtCabe7(sub, ax + 4, Y + 9, X + Wd - 8 - ax - 4, { col: '#c8b8e0' });
        const AX = X + 6, AY = Y + 25, AW = Wd - 12, AH = Wd >= 330 ? 132 : 112;
        bx.fillStyle = '#07050c'; bx.fillRect(AX, AY, AW, AH); bx.strokeStyle = 'rgba(143,227,216,0.35)'; bx.strokeRect(AX + 0.5, AY + 0.5, AW - 1, AH - 1);
        bx.save(); bx.beginPath(); bx.rect(AX + 1, AY + 1, AW - 2, AH - 2); bx.clip();
        let titulo = '', desc = '';
        if (aba === 0) {
          const s = Math.max(1, Math.min(6, Math.floor(Math.min((AW - 4) / d.w, (AH - 4) / d.h)))), img = miniMapa4(mp, s), ox = Math.round(AX + (AW - img.width) / 2), oy = Math.round(AY + (AH - img.height) / 2);
          bx.fillStyle = 'rgba(0,0,0,0.55)'; bx.fillRect(ox + 3, oy + 3, img.width, img.height); bx.drawImage(img, ox, oy);
          const L = LV[sel]; if (L) { const a = 0.5 + 0.5 * Math.sin(t * 0.2); bx.globalAlpha = a; bx.strokeStyle = '#ffffff'; bx.strokeRect(ox + L.x * s - 1.5, oy + L.y * s - 1.5, L.w * s + 3, L.h * s + 3); bx.globalAlpha = 1; titulo = L.nm; desc = descLugar4(L, mp); }
          if (alvoAqui) marca7(Math.round(ox + alvoAqui[0] * s), Math.round(oy + alvoAqui[1] * s) - 1, '!', '#ffd060', t);
          const vx = ox + pos[0] / 16 * s, vy = oy + pos[1] / 16 * s, r1 = 3 + (t * 0.25) % 5; bx.globalAlpha = 1 - ((t * 0.25) % 5) / 5; bx.strokeStyle = '#ff7aa8'; bx.beginPath(); bx.arc(vx, vy - 1, r1, 0, 7); bx.stroke(); bx.globalAlpha = 1;
          bx.fillStyle = '#000'; bx.fillRect(Math.round(vx) - 3, Math.round(vy) - 4, 7, 6); bx.fillStyle = '#a8683a'; bx.fillRect(Math.round(vx) - 2, Math.round(vy) - 3, 5, 4); bx.fillStyle = '#ffd060'; bx.fillRect(Math.round(vx), Math.round(vy) - 2, 1, 2);
        } else {
          const M = mapaMundo6(AW - 2, AH - 2); bx.drawImage(M, AX + 1, AY + 1); const P = m => [AX + 1 + m.x * (AW - 2), AY + 1 + m.y * (AH - 2)];
          bx.strokeStyle = 'rgba(90,60,30,0.7)'; bx.setLineDash([3, 3]); for (const [a, b] of ESTRADAS4) { const A1 = MUNDO4.find(m => m.id === a), B1 = MUNDO4.find(m => m.id === b); if (!A1 || !B1) continue; const [x1, y1] = P(A1), [x2, y2] = P(B1); bx.beginPath(); bx.moveTo(x1, y1); bx.lineTo(x2, y2); bx.stroke(); } bx.setLineDash([]);
          MV.forEach((m, j) => { const [px, py] = P(m), tem = m.tem(), on = j === selM;
            if (tem) { luz3(px, py, on ? 14 : 8, '#ffb040', on ? 0.5 : 0.25); bx.fillStyle = m.id === 'reino' ? '#7a1a2a' : '#c89a30'; bx.fillRect(Math.round(px) - 2, Math.round(py) - 2, 5, 5); bx.fillStyle = '#fff0c0'; bx.fillRect(Math.round(px), Math.round(py), 1, 1); }
            else { bx.fillStyle = 'rgba(90,70,50,0.6)'; bx.fillRect(Math.round(px) - 2, Math.round(py) - 2, 5, 5); }
            if (m.g === grupo) marca7(Math.round(px), Math.round(py) - 6, '', '#ff7aa8', t, true);
            if (noMundo === m.id && m.g !== grupo) marca7(Math.round(px) + 6, Math.round(py) - 4, '!', '#ffd060', t);
            if (on) { const r = 6 + Math.sin(t / 6) * 1.5; bx.strokeStyle = tem ? '#ff5a3a' : '#8a7a6a'; bx.beginPath(); bx.arc(px, py, r, 0, 7); bx.stroke(); } });
          const m = MV[selM]; if (m) { titulo = m.tem() ? m.nm : '???'; desc = m.tem() ? m.d() : 'Um lugar que o mapa ainda não conhece.'; if (m.g === grupo) desc = 'Você está aqui. ' + desc; }
        }
        bx.restore();
        const LY = AY + AH + 5, cont = aba === 0 ? (sel + 1) + '/' + LV.length : (MV.filter(m => m.tem()).length + ' de ' + MV.length + ' lugares');
        txtCabe7(titulo || '', X + 8, LY, Wd - 16 - lineW(rich(cont)) - 8, { col: '#ffd890' }); txt(cont, X + Wd - 8, LY, { align: 'right', col: '#6a6078' });
        const linhas = Math.max(1, Math.floor((Y + Hd - 6 - (LY + 12)) / 10)), hist = A && A.H ? '! ' + A.H.nm + (A.H.onde ? ' — ' + A.H.onde : '') : '';
        const nd = txtLinhas7(desc || '', X + 8, LY + 12, Wd - 16, Math.max(1, linhas - (hist ? 1 : 0)), { col: '#b8aecb', lh: 10 });
        if (hist) txtCabe7(hist, X + 8, Y + Hd - 16, Wd - 16, { col: '#ffd060' });
      } };
    openWin(w);
  });
}
// no menu (X / ☰): "Mapa" é a primeira opção
// O MENU (X / ☰) é só o menu: o que fazer agora, mapa, reino, grupo, formação, salvar. Os LUGARES (lojas, prédios, lutas,
// pessoas) só andando até eles — antes o bolso listava os lugares de todos os mapas e abria cenas fora de lugar.
const MENU4 = ['obj4', 'mapa4', 'vao4', 'reino', 'equip', 'formacao', 'salvar'];
{ const _ops4m = opsReino4; opsReino4 = function () { const L = _ops4m.apply(this, arguments), H = histT4_4();
  L.splice(1, 0, { k: 'obj4', label: 'O que fazer agora', d: H ? H.nm + (H.onde ? ' — ' + H.onde : '') : 'Nada urgente: explore o reino.' },
    { k: 'mapa4', label: 'Mapa', d: 'O mapa daqui e o mundo. "!" onde a história continua; esquerda/direita troca a aba.' },
    { k: 'vao4', label: 'Dobrar o Vão (viagem rápida)', d: 'O baú abre a tampa por dentro e sai em outro lugar que já conhece.' });
  marcaVisto4();
  for (const o of L) if (MENU4.includes(o.k)) o.menu = true;
  return L; }; }
{ const _us4m = usarReino4; usarReino4 = async function (k) { if (k === 'mapa4') return telaMapa4();
  if (k === 'obj4') { const H = histT4_4(); return say(H ? '[' + H.nm + '. ' + H.d + (H.onde ? ' Onde: ' + H.onde + '.' : '') + ' No mapa, é o "!" dourado.]' : '[Nada urgente agora. Ande pelo reino, fale com o povo, ajude nas Vilas.]', 'sis'); }
  return _us4m.apply(this, arguments); }; }

// ================= DOBRAR O VÃO: viagem rápida (pedido do usuário; v9) =================
// O baú carrega o Vão dentro dele: abre a tampa por dentro e sai em outro lugar que já conhece. O Reino do Baú inteiro vale
// desde o começo (menos o Vão de Baixo até ser visitado); o Norte e Fundo-de-Forja, os mapas já pisados (G.flags.vist4).
const VAO_ORDEM4 = ['capital', 'porto', 'mercado', 'embaixadas', 'vilas', 'fronteira', 'vaoBaixo', 'norteEstrada', 'alcateia', 'forjaBoca', 'forjaCidade', 'forjaCoracao'];
function marcaVisto4() { const F = G.flags; if (!F) return; F.vist4 = F.vist4 || {}; const g = REINO4.grupo || 'reino4', m = CID12.ult[g]; if (m) F.vist4[m] = 1;
  if (F.norteVisto4) F.vist4.norteEstrada = 1; if (F.forjaVista4) F.vist4.forjaBoca = 1; }
function destinosVao4() {
  const F = G.flags, V = F.vist4 || {}, aqui = CID12.ult[REINO4.grupo || 'reino4'];
  return VAO_ORDEM4.filter(m => CIDADES12[m] && (V[m] || (grupoDe4(m) === 'reino4' && m !== 'vaoBaixo'))).map(m => ({ m, label: CIDADES12[m].nm + (m === aqui ? '  (aqui)' : ''), disabled: m === aqui,
    d: grupoDe4(m) === 'norte4' ? 'O Norte, na neve.' : grupoDe4(m) === 'forja4' ? 'Debaixo da montanha dos anões.' : 'O Reino do Baú.' }));
}
async function dobrarVao4() {
  marcaVisto4(); const ops = destinosVao4().concat([{ m: null, label: 'Ficar', d: '' }]);
  const i = await list({ x: -OXW() + Math.max(6, (W - 230) / 2), y: 30, w: 230, title: 'Dobrar o Vão', items: ops, desc: n => ops[n] && ops[n].d, descY: 196, allowDisabled: true, maxVis: 9 });
  if (i == null || i < 0 || !ops[i].m || ops[i].disabled) return;
  const m = ops[i].m, d = CIDADES12[m], F = G.flags; sfx('select');
  await fadeOut(12);
  if (!F.vaoUsado4) { F.vaoUsado4 = 1; cena3(t => { bx.fillStyle = '#07050c'; bx.fillRect(-OXW() - 2, -2, W + 4, 244); for (let k = 0; k < 40; k++) { const a = k * 2.4 + t * 0.01, r = (k * 13 + t * 0.6) % 120; bx.fillStyle = k % 3 ? '#8fe3d8' : '#ffb040'; bx.fillRect(Math.round(W / 2 - OXW() + Math.cos(a) * r), Math.round(110 + Math.sin(a) * r * 0.5), 1, 1); } }, so7([atorEu(110, 150), atorLume3(80, 150)])); await fadeIn(12);
    await say('* Por dentro, o baú é maior que por fora. Sempre foi. Desde o Vão, ele é maior que o caminho também.');
    await say('* Você abre a tampa por dentro, dobra a distância como quem dobra um mapa, e sai do outro lado.');
    await say('* A Lume segura o seu braço o tempo todo. "Eu sei que você sabe o caminho. Eu só gosto de segurar."');
    await fadeOut(12); }
  const c = d.chega || [Math.floor(d.w / 2), Math.floor(d.h / 2)]; irPara4(m, c[0], c[1]); F.vist4[m] = 1; G.hora3 = (G.hora3 || 0) + 10;
}
{ const _us4v = usarReino4; usarReino4 = async function (k) { if (k === 'vao4') return dobrarVao4(); return _us4v.apply(this, arguments); }; }
