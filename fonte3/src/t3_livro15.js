// ================= T3: O GRIMÓRIO VIRA UM LIVRO DE VERDADE (v15) =================
// Pedido do usuário (com prints): "1) não consigo selecionar combinações com a runa nova: quando clico para selecionar, passa
// para o próximo, sem confirmar; 2) melhore a página do grimório: letras sobrepondo; faça parecer um LIVRO MÁGICO com
// PÁGINAS PASSANDO e, se possível, DESENHOS DE DEMONSTRAÇÃO de como o feitiço fica ao ser lançado, além do círculo".
//  - A na mesa agora ABRE A LISTA da linha (todas as opções com nome e se fecham ou não) e CONFIRMA com A; as setas
//    esquerda/direita ainda trocam rápido. Escolher pula para a próxima linha.
//  - O livro: capa de couro com cantos dourados, duas páginas de pergaminho com lombada; à ESQUERDA o círculo (ao vivo) e,
//    embaixo, a DEMONSTRAÇÃO desenhada a tinta (o baú, os alvos, a forma do feitiço na grade, o projétil/onda/coro na cor do
//    elemento, o par de olhos do Olhado); à DIREITA as escolhas. Trocar de página do Grimório VIRA A FOLHA (animação).
//  - Nada de janela por cima de texto (o texto do jogo é desenhado por último, então uma janela por cima deixava letras
//    vazando): Reescrever/Apagar e as listas de escolha abrem DENTRO da página, e o que está embaixo não é desenhado.
//  - Tela estreita (celular em pé): uma página só, com o círculo e a demonstração lado a lado em cima.
const TINTA15 = '#2a1f48', SEPIA15 = '#6a5236', FRACO15 = '#8a7660';
const escuro15 = c => { try { return ramp(c)[1]; } catch (e) { return TINTA15; } };
// ---------- o livro ----------
function livro15(X, Y, Wd, Hd, umaPag) {
  const R = (x, y, w, h, c) => { bx.fillStyle = c; bx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  R(X, Y, Wd, Hd, '#3a1e2c'); R(X + 1, Y + 1, Wd - 2, Hd - 2, '#5a2e3e'); R(X + 3, Y + 3, Wd - 6, Hd - 6, '#4a2434');
  for (let i = X + 6; i < X + Wd - 6; i += 9) R(i, Y + 4, 1, 1, '#6a3a4a');
  for (const [cx, cy, sx, sy] of [[X, Y, 1, 1], [X + Wd, Y, -1, 1], [X, Y + Hd, 1, -1], [X + Wd, Y + Hd, -1, -1]]) { R(cx + (sx < 0 ? -10 : 0), cy + (sy < 0 ? -3 : 0), 10, 3, '#c8a040'); R(cx + (sx < 0 ? -3 : 0), cy + (sy < 0 ? -10 : 0), 3, 10, '#c8a040'); R(cx + sx * 4 - (sx < 0 ? 1 : 0), cy + sy * 4 - (sy < 0 ? 1 : 0), 2, 2, '#ffe08a'); }
  const top = Y + 16, bot = Y + Hd - 7, h = bot - top;
  const pag = (x, w, lado) => { R(x, top, w, h, '#efe3c6'); for (let i = 0; i < 3; i++) R(lado < 0 ? x + i : x + w - 1 - i, top + 1, 1, h - 2, ['#d8c8a2', '#e2d4b2', '#e8dcbe'][i]);
    R(x, bot - 1, w, 1, '#c8b48c'); R(x, bot, w, 2, '#a8946c'); for (let y = top + 9; y < bot - 3; y += 9) R(x + 6, y, w - 12, 1, 'rgba(160,130,90,0.13)');
    const gx = lado < 0 ? x + w - 10 : x; bx.fillStyle = 'rgba(80,50,20,0.10)'; bx.fillRect(gx, top, 10, h); };
  if (umaPag) { pag(X + 6, Wd - 12, 1); return { top, bot, L: { x: X + 6, w: Wd - 12 }, Rr: { x: X + 6, w: Wd - 12 } }; }
  const meio = Math.round(X + Wd / 2), lw = meio - X - 7, rw = X + Wd - 6 - meio - 1;
  pag(X + 6, lw, -1); pag(meio + 1, rw, 1); R(meio - 1, top - 2, 2, h + 6, '#2a1420');
  R(meio - 1, top - 6, 1, 10, '#a83a4a'); R(meio, top - 6, 1, 12, '#c84a5a');   // a fita marcadora
  return { top, bot, L: { x: X + 6, w: lw }, Rr: { x: meio + 1, w: rw } };
}
// efeitos mágicos do livro: brilho atrás do círculo, faíscas douradas subindo das páginas, runas flutuando nas margens
function magia15(B, t, cx, cy, cor) {
  bx.save();
  if (cx != null) { luz3(cx, cy, 58 + Math.sin(t / 20) * 4, cor || '#c8a0ff', 0.16 + Math.sin(t / 15) * 0.04); }
  for (let i = 0; i < 14; i++) { const ph = (t * 0.6 + i * 53) % 160, x = B.L.x + ((i * 97) % Math.max(10, (B.Rr.x + B.Rr.w - B.L.x))), y = B.bot - ph, a = Math.sin(ph / 160 * Math.PI);
    if (y < B.top) continue; bx.globalAlpha = a * 0.7; bx.fillStyle = i % 3 ? '#ffd860' : '#c8a0ff'; bx.fillRect(Math.round(x + Math.sin((t + i * 20) / 18) * 3), Math.round(y), 1, 1); if (i % 4 === 0) { bx.globalAlpha = a * 0.3; bx.fillRect(Math.round(x + Math.sin((t + i * 20) / 18) * 3) - 1, Math.round(y), 3, 1); } }
  const RUN = ['ᚠ', 'ᚱ', 'ᛟ'];
  for (let i = 0; i < 6; i++) { const lado = i % 2 ? B.Rr.x + B.Rr.w - 5 : B.L.x + 2, y = B.top + 20 + ((i * 37 + t * 0.15) % (B.bot - B.top - 30)); bx.globalAlpha = 0.18 + 0.12 * Math.sin((t + i * 30) / 25); bx.fillStyle = '#7a5aa8';
    const yy = Math.round(y); bx.fillRect(lado, yy, 2, 1); bx.fillRect(lado + (i % 3), yy + 1, 1, 2); bx.fillRect(lado, yy + 3, 3, 1); }
  bx.restore();
}
// a folha virando (de um lado para o outro)
function virar15(B, k, dir) {   // k 0..1
  if (!B || k <= 0 || k >= 1) return; const meio = B.L.x + B.L.w + 1, top = B.top, h = B.bot - B.top;
  const fase = dir > 0 ? k : 1 - k, larg = Math.cos(fase * Math.PI) * B.Rr.w;   // >0 à direita da lombada, <0 à esquerda
  const x0 = larg >= 0 ? meio : meio + larg, w = Math.abs(larg), lev = Math.sin(fase * Math.PI) * 8;
  bx.save(); bx.fillStyle = 'rgba(0,0,0,0.18)'; bx.fillRect(Math.round(x0 + (larg >= 0 ? 4 : -4)), top + 3, Math.round(w), h);
  const g = bx.createLinearGradient(x0, 0, x0 + w, 0); const claro = '#f4ead2', somb = '#c8b48c';
  if (larg >= 0) { g.addColorStop(0, somb); g.addColorStop(1, claro); } else { g.addColorStop(0, claro); g.addColorStop(1, somb); }
  bx.fillStyle = g; bx.beginPath(); bx.moveTo(meio, top); bx.lineTo(meio + larg, top - lev); bx.lineTo(meio + larg, top + h + lev * 0.4); bx.lineTo(meio, top + h); bx.closePath(); bx.fill();
  bx.strokeStyle = '#a8946c'; bx.stroke(); bx.restore();
}
// ---------- a DEMONSTRAÇÃO desenhada a tinta ----------
function demo15(p, x, y, w, h, t) {
  if (!p || !p.e1 || !FORMA3G[p.f]) return;
  const R = (a, b, c, d, col) => { bx.fillStyle = col; bx.fillRect(Math.round(a), Math.round(b), Math.round(c), Math.round(d)); };
  const C = 9, rows = 5, cols = Math.max(7, Math.min(11, Math.floor((w - 4) / C))), gx = Math.round(x + (w - cols * C) / 2), gy = Math.round(y + (h - rows * C) / 2) + 2;
  const cor = ELX3[p.e1].c, cor2 = p.e2 ? ELX3[p.e2].c : cor, F = FORMA3G[p.f], r = (TAMG[p.t || 'm'] || TAMG.m).raio;
  // grade a lápis
  bx.fillStyle = 'rgba(90,70,50,0.22)'; for (let i = 0; i <= cols; i++) bx.fillRect(gx + i * C, gy, 1, rows * C); for (let j = 0; j <= rows; j++) bx.fillRect(gx, gy + j * C, cols * C, 1);
  const cel = (i, j) => [gx + i * C + C / 2, gy + j * C + C / 2], dentroD = (i, j) => i >= 0 && j >= 0 && i < cols && j < rows;
  const eu = [1, 2], ali = [1, 0], alvos = [[cols - 3, 2], [cols - 2, 1], [cols - 2, 3], [4, 2]], alvo = alvos[0];
  // quem é atingido
  let area = [];
  if (F.coro) { for (let j = -r - 1; j <= r + 1; j++) for (let i = -r - 1; i <= r + 1; i++) if ((i || j) && Math.abs(i) + Math.abs(j) <= r + 1) area.push([eu[0] + i, eu[1] + j]); }
  else if (F.linha) { for (let i = 1; i <= 3 + r; i++) area.push([eu[0] + i, eu[1]]); }
  else if (F.aliado) area = [ali];
  else if (F.salta || p.f === 'ancora' || p.f === 'chave') area = [alvo];
  else { area = [alvo]; if (r >= 1) area.push([alvo[0] + 1, alvo[1]], [alvo[0] - 1, alvo[1]], [alvo[0], alvo[1] + 1], [alvo[0], alvo[1] - 1]); if (r >= 2) area.push([alvo[0] + 1, alvo[1] + 1], [alvo[0] - 1, alvo[1] - 1], [alvo[0] + 1, alvo[1] - 1], [alvo[0] - 1, alvo[1] + 1]); }
  area = area.filter(([i, j]) => dentroD(i, j));
  const ciclo = 150, f = t % ciclo, lanc = 22, voo = F.linha || F.coro || F.aliado ? 0 : 26, imp = lanc + voo;
  // as figuras a tinta: o baú e os alvos (bonequinhos), o aliado (no Véu)
  const bau = (i, j) => { const [cx, cy] = cel(i, j); R(cx - 3, cy - 2, 7, 5, TINTA15); R(cx - 3, cy - 3, 7, 1, '#5a4a7a'); R(cx - 2, cy - 1, 5, 1, '#efe3c6'); if (f < lanc && f % 6 < 3) { R(cx - 1, cy - 6, 3, 2, cor); } };
  const boneco = (i, j, k, ali) => { const [cx, cy] = cel(i, j), atingido = !ali && area.some(a => a[0] === i && a[1] === j) && f > imp; const tr = atingido && f < imp + 12 ? (f % 4 < 2 ? 1 : -1) : 0, col = ali ? '#3a6a4a' : '#5a2a2a';
    R(cx - 1 + tr, cy - 4, 3, 3, col); R(cx - 1 + tr, cy - 1, 3, 4, col); R(cx - 2 + tr, cy, 1, 2, col); R(cx + 2 + tr, cy, 1, 2, col); if (atingido && f > imp + 8) { R(cx + 3, cy - 6, 1, 1, cor2); R(cx - 4, cy - 5, 1, 1, cor); } };
  // a área ilumina no impacto
  if (f >= imp && f < imp + 46) { const a = Math.max(0, 1 - (f - imp) / 46); bx.save(); for (const [i, j] of area) { bx.globalAlpha = 0.25 + 0.4 * a; R(gx + i * C + 1, gy + j * C + 1, C - 1, C - 1, (i + j) % 2 ? cor : cor2); } bx.restore(); }
  else if (f < imp) { bx.save(); bx.globalAlpha = 0.18; for (const [i, j] of area) R(gx + i * C + 1, gy + j * C + 1, C - 1, C - 1, cor); bx.restore(); }   // a área prevista, clarinha
  if (p.f === 'mina' && f >= imp - 10) { const [cx, cy] = cel(alvo[0], alvo[1]); bx.strokeStyle = cor; bx.beginPath(); bx.arc(cx, cy + 1, 3, 0, 7); bx.stroke(); }
  bau(eu[0], eu[1]); if (F.aliado) boneco(ali[0], ali[1], 0, true); for (const [k, [i, j]] of alvos.entries()) boneco(i, j, k, false);
  // o lançamento
  const [ex, ey] = cel(eu[0], eu[1]);
  if (F.coro && f >= lanc - 4 && f < imp + 30) { const k = (f - lanc + 4) / 34; bx.save(); bx.strokeStyle = cor; bx.globalAlpha = Math.max(0, 1 - k); bx.beginPath(); bx.arc(ex, ey, 4 + k * (r + 1.5) * C, 0, 7); bx.stroke(); bx.restore(); }
  else if (F.linha && f >= lanc && f < imp + 24) { const k = Math.min(1, (f - lanc) / 18), comp = (3 + r) * C * k; R(ex + 4, ey - 2, comp, 1, cor); R(ex + 4, ey + 1, comp * 0.9, 1, cor2); R(ex + 4 + comp - 2, ey - 3, 2, 7, cor); }
  else if (F.aliado && f >= lanc && f < imp + 40) { const [ax, ay] = cel(ali[0], ali[1]); bx.save(); bx.strokeStyle = cor; bx.globalAlpha = 0.8; bx.strokeRect(ax - 4, ay - 5, 9, 10); bx.restore(); }
  else if (voo && f >= lanc && f < imp) { const k = (f - lanc) / voo, [tx, ty] = cel(alvo[0], alvo[1]), px = ex + (tx - ex) * k, py = ey + (ty - ey) * k - Math.sin(k * Math.PI) * 8;
    const sz = p.f === 'ancora' ? 4 : 3; R(px - 1, py - 1, sz, sz, cor); R(px - 3, py, 2, 1, cor2); }
  if (F.salta && f >= imp && f < imp + 30) { bx.save(); bx.strokeStyle = cor; bx.beginPath(); const [a1, b1] = cel(alvo[0], alvo[1]), [a2, b2] = cel(alvos[1][0], alvos[1][1]), [a3, b3] = cel(alvos[2][0], alvos[2][1]); bx.moveTo(a1, b1); bx.lineTo(a2, b2); if (f > imp + 12) bx.lineTo(a3, b3); bx.stroke(); bx.restore(); }
  // o Olhado: o par de olhos em cima de cada atingido
  if ((p.e1 === 'olhado' || p.e2 === 'olhado') && f >= imp && f < imp + 50) for (const [i, j] of area.slice(0, 3)) { const [cx, cy] = cel(i, j), ab = f < imp + 8 ? (f - imp) / 8 : f > imp + 40 ? (imp + 50 - f) / 10 : 1;
    for (const l of [-1, 1]) { const ox = cx + l * 4, oy = cy - 10; bx.strokeStyle = '#c8a040'; bx.beginPath(); bx.arc(ox, oy, 3.5, 0, 7); bx.stroke(); R(ox - 2, oy - Math.max(0.5, ab), 4, Math.max(1, ab * 2), TINTA15); if (ab > 0.6) R(ox, oy, 1, 1, cor2 === cor ? '#ff9a40' : cor2); } }
  // legenda
  const leg = F.coro ? 'em volta de você' : F.linha ? 'em linha, atravessa' : F.aliado ? 'num aliado' : F.salta ? 'acerta e salta' : p.f === 'mina' ? 'glifo no chão' : r ? 'explode no ponto' : 'um alvo';
  txt(leg, x + w / 2, gy + rows * C + 3, { align: 'center', col: FRACO15 });
}

// ---------- a MESA DE ESCREVER, como página do livro ----------
mesa8 = function (i) {
  return new Promise(res => {
    const Gm = grim3(), atual = Gm.paginas[i], els = Gm.elems, forms = Gm.forms, mods = [null, ...Gm.mods], tams = ['p', 'm', 'g'];
    const st = { e1: Math.max(0, els.indexOf(atual ? atual.e1 : els[0])), e2: 0, f: Math.max(0, forms.indexOf(atual ? atual.f : 'dardo')), m: Math.max(0, mods.indexOf(atual ? atual.m || null : null)), t: tams.indexOf(atual ? atual.t || 'm' : 'm'), row: 0 };
    if (atual && atual.e2) st.e2 = Math.max(0, opcoesE2_8(els[st.e1]).findIndex(o => o.k === atual.e2));
    const ROWS = ['e1', 'e2', 'f', 'm', 't', 'ok'];
    const spec = () => { const o2 = opcoesE2_8(els[st.e1])[st.e2] || { k: null }, p = { e1: els[st.e1], f: forms[st.f], t: tams[st.t] }; if (o2.k) p.e2 = o2.k; if (mods[st.m]) p.m = mods[st.m]; return p; };
    const problema = () => { const o2 = opcoesE2_8(els[st.e1])[st.e2]; if (o2 && !o2.ok) return o2.d; if (igual8(spec(), atual)) return null; const c = custoTinta8(spec()); if (tintaTotal8() < c) return 'Falta tinta: precisa de ' + c + ', você tem ' + tintaTotal8() + '. Tinta de Superfície: Madame Pavio, Ofélia, mercado de Auren e alguns baús.'; return null; };
    // as opções de cada linha (para a lista que abre com A)
    const opcoes = r => {
      if (r === 'e1') return els.map(k => ({ nm: ELX3[k].nm, col: escuro15(ELX3[k].c), ok: true, d: descElem3(k) }));
      if (r === 'e2') return opcoesE2_8(els[st.e1]).map(o => ({ nm: o.nm, col: o.k ? (o.ok ? escuro15(ELX3[o.k].c) : '#a05050') : SEPIA15, ok: o.ok, d: o.d }));
      if (r === 'f') return forms.map(k => ({ nm: FORMA3G[k].nm, col: TINTA15, ok: true, d: FORMA3G[k].d }));
      if (r === 'm') return mods.map(k => ({ nm: k ? MARCA3G[k].nm : '(nenhuma)', col: k ? '#8a5a10' : FRACO15, ok: true, d: k ? MARCA3G[k].d + ' (+1 tinta)' : 'Sem marca.' }));
      if (r === 't') return tams.map((k, j) => ({ nm: TAMG[k].nm, col: TINTA15, ok: true, d: ['-20% de força, 30% mais barato, 1 ação a menos; área menor.', 'O padrão.', '+25% de força, 40% mais caro, 1 ação a mais; área maior. (+1 tinta)'][j] }));
      return []; };
    const idxDe = r => ({ e1: st.e1, e2: st.e2, f: st.f, m: st.m, t: st.t })[r];
    const poe = (r, v) => { if (r === 'e1') { if (st.e1 !== v) st.e2 = 0; st.e1 = v; } else st[r] = v; };
    let t = 0, aviso = 0, mud = 0, pick = null, abre = 0;
    const w = { type: 'mesa8',
      update() { t++; if (aviso > 0) aviso--; if (abre < 16) abre++;
        if (pick) { const L = opcoes(pick.r);
          if (navp('up')) { pick.i = (pick.i + L.length - 1) % L.length; sfx('move'); }
          if (navp('down')) { pick.i = (pick.i + 1) % L.length; sfx('move'); }
          if (btnp('a')) { if (!L[pick.i].ok) { sfx('cancel'); aviso = 60; return; } poe(pick.r, pick.i); sfx('select'); st.row = Math.min(ROWS.length - 1, ROWS.indexOf(pick.r) + 1); pick = null; mud = t; }
          else if (btnp('b')) { sfx('cancel'); pick = null; }
          return; }
        const r = ROWS[st.row];
        if (navp('up')) { st.row = (st.row + ROWS.length - 1) % ROWS.length; sfx('move'); }
        if (navp('down')) { st.row = (st.row + 1) % ROWS.length; sfx('move'); }
        const muda = d => { const n = opcoes(r).length; if (!n) return; poe(r, (idxDe(r) + n + d) % n); sfx('move'); mud = t; };
        if (r !== 'ok') { if (navp('left')) muda(-1); if (navp('right')) muda(1); }
        if (btnp('a')) { if (r !== 'ok') { pick = { r, i: idxDe(r) }; sfx('select'); return; }
          const pb = problema(); if (pb) { sfx('cancel'); aviso = 90; return; }
          sfx('select'); closeWin(this); res(igual8(spec(), atual) ? 'igual' : spec()); }
        else if (btnp('b')) { sfx('cancel'); closeWin(this); res(null); } },
      draw() { try { this._d(); } catch (e) { console.error('mesa15', e); bx.globalAlpha = 1; } },
      _d() {
        dimTela7(); const { Wd, Hd, X, Y } = moldura7(), larga = Wd >= 330, p = spec(), o2 = opcoesE2_8(els[st.e1])[st.e2], pb = problema(), c = custoPagina3(p, null);
        const B = livro15(X, Y, Wd, Hd, !larga);
        if (abre < 12) { virar15(B, abre / 16, 1); return; }
        magia15(B, t, larga ? B.L.x + B.L.w / 2 : B.L.x + 40, larga ? B.top + 56 : B.top + 36, ELX3[els[st.e1]].c);
        txtCabe7('Página ' + (i + 1) + ' · escrevendo', X + 10, Y + 5, Wd - 90, { col: '#f0d890' }); txt('Tinta ' + tintaTotal8(), X + Wd - 10, Y + 5, { align: 'right', col: '#f0d890' });
        // ESQUERDA: o círculo e a demonstração
        const Lp = B.L, nomeOk = !(o2 && !o2.ok);
        if (larga) {
          glifoNoPapel8(p, Lp.x + Lp.w / 2, B.top + 56, 96, { ink: TINTA15, cor: true, prog: 0, guia: true });
          txtCabe7(nomeOk ? nomePagina3(p) : '???', Lp.x + 8, B.top + 108, Lp.w - 16, { col: escuro15(ELX3[p.e1].c) });
          txtCabe7((nomeOk ? nomeFus8(p) : '???') + ' · ' + c.ac + 'AÇ ' + c.pm + 'PM', Lp.x + 8, B.top + 119, Lp.w - 16, { col: SEPIA15 });
          bx.fillStyle = 'rgba(106,82,54,0.35)'; bx.fillRect(Lp.x + 10, B.top + 131, Lp.w - 20, 1);
          demo15(p, Lp.x + 4, B.top + 134, Lp.w - 8, B.bot - B.top - 146, t);
        } else {
          glifoNoPapel8(p, Lp.x + 40, B.top + 36, 64, { ink: TINTA15, cor: true, prog: 0, guia: true });
          demo15(p, Lp.x + 80, B.top + 2, Lp.w - 84, 64, t);
        }
        // DIREITA: as escolhas (ou a lista aberta)
        const Rp = B.Rr, LX = larga ? Rp.x + 8 : Lp.x + 8, LW = larga ? Rp.w - 16 : Lp.w - 16, LY = larga ? B.top + 6 : B.top + 74, LH = larga ? 15 : 12;
        const fimP = B.bot - 4;
        if (pick) {
          const L = opcoes(pick.r), titulo = { e1: 'Escolha o sigilo', e2: 'Com qual 2º sigilo?', f: 'Quais sinais?', m: 'Qual marca?', t: 'Qual tamanho?' }[pick.r];
          txtCabe7(titulo, LX, LY, LW, { col: SEPIA15 });
          const maxV = Math.max(3, Math.floor((fimP - LY - 14 - 36) / LH)), ini = Math.max(0, Math.min(L.length - maxV, pick.i - Math.floor(maxV / 2)));
          L.slice(ini, ini + maxV).forEach((o, k) => { const j = ini + k, y = LY + 13 + k * LH, on = j === pick.i;
            if (on) { bx.fillStyle = 'rgba(168,120,200,0.30)'; bx.fillRect(LX - 3, y - 2, LW + 6, LH - 1); bx.fillStyle = '#c84a5a'; bx.fillRect(LX - 3, y - 2, 2, LH - 1); }
            txtCabe7(o.nm, LX + 2, y, LW - 4, { col: o.ok ? o.col : '#a07070' }); });
          if (ini > 0) txt('^', LX + LW - 4, LY + 12, { col: FRACO15 }); if (ini + maxV < L.length) txt('v', LX + LW - 4, LY + 13 + maxV * LH - 8, { col: FRACO15 });
          const dy = LY + 18 + maxV * LH; bx.fillStyle = 'rgba(106,82,54,0.35)'; bx.fillRect(LX, dy - 3, LW, 1);
          txtLinhas7((aviso > 0 && !L[pick.i].ok ? '{r}' : '') + L[pick.i].d, LX, dy, LW, Math.max(1, Math.floor((fimP - dy - 10) / 10)), { col: aviso > 0 && !L[pick.i].ok ? '#a03030' : SEPIA15, lh: 10 });
          txtCabe7('A: escolher   B: voltar', LX, fimP - 9, LW, { col: FRACO15 });
          return;
        }
        const lab = { e1: ['Sigilo', ELX3[els[st.e1]].nm, escuro15(ELX3[els[st.e1]].c)], e2: ['2º sigilo', o2 ? o2.nm : '-', o2 && !o2.ok ? '#a03030' : o2 && o2.k ? escuro15(ELX3[o2.k].c) : FRACO15],
          f: ['Sinais', FORMA3G[forms[st.f]].nm, TINTA15], m: ['Marca', mods[st.m] ? MARCA3G[mods[st.m]].nm : '(nenhuma)', mods[st.m] ? '#8a5a10' : FRACO15], t: ['Tamanho', TAMG[tams[st.t]].nm, TINTA15],
          ok: [igual8(p, atual) ? 'Manter a página' : 'Traçar o anel', igual8(p, atual) ? '' : custoTinta8(p) + ' tinta', pb ? '#a03030' : '#8a5a10'] };
        ROWS.forEach((k, j) => { const y = LY + j * LH, on = j === st.row, [a, b, cor] = lab[k];
          if (on) { bx.fillStyle = 'rgba(168,120,200,0.28)'; bx.fillRect(LX - 3, y - 2, LW + 6, LH - 1); bx.fillStyle = '#c84a5a'; bx.fillRect(LX - 3, y - 2, 2, LH - 1); }
          if (k === 'ok') { txtCabe7(a, LX + 2, y, LW - 50, { col: cor }); if (b) txt(b, LX + LW, y, { align: 'right', col: pb ? '#a03030' : SEPIA15 }); return; }
          txt(a, LX + 2, y, { col: on ? TINTA15 : SEPIA15 }); const vv = cabe7(b, LW - 62), vw = lineW(rich(vv)); txt(vv, LX + LW - vw, y, { col: cor }); });
        const DY = LY + ROWS.length * LH + 4; bx.fillStyle = 'rgba(106,82,54,0.35)'; bx.fillRect(LX, DY - 3, LW, 1);
        const r = ROWS[st.row], dsc = { e1: descElem3(els[st.e1]), e2: o2 ? o2.d : '', f: FORMA3G[forms[st.f]].nm + ': ' + FORMA3G[forms[st.f]].d, m: mods[st.m] ? MARCA3G[mods[st.m]].nm + ': ' + MARCA3G[mods[st.m]].d + ' (+1 tinta)' : 'Sem marca: nada nas diagonais do círculo.',
          t: ['Pequeno: -20% de força, 30% mais barato, 1 ação a menos; área menor.', 'Médio: o padrão.', 'Grande: +25% de força, 40% mais caro, 1 ação a mais; área maior. (+1 tinta)'][st.t],
          ok: pb || (igual8(p, atual) ? 'A página fica como está (não gasta tinta).' : 'Gire o direcional em volta do círculo para fechar o anel. Traço firme: +8% de força.') }[r];
        const nL = Math.max(1, Math.floor((fimP - DY - 12) / 11));
        txtLinhas7(dsc, LX, DY, LW, nL, { col: pb && (r === 'ok' || aviso > 0) ? '#a03030' : SEPIA15, lh: 11 });
        txtCabe7(r === 'ok' ? 'A: traçar   B: fechar' : 'A: ver opções   <>: trocar', LX, fimP - 9, LW, { col: FRACO15 });
        if (abre < 16) virar15(B, abre / 16, 1);
      } };
    openWin(w);
  });
};

// ---------- o ÍNDICE do Grimório, como livro ----------
telaGrimorio8 = function () {
  return new Promise(res => {
    MSG8 = null; const Gm = grim3(); selos8(); let sel = 0, t = 0, mud = 0, ocupado = false, sub = null, vira = 0, viraDir = 1;
    const itens = () => { const L = []; for (let k = 0; k < Gm.max; k++) L.push({ k: 'pag', i: k, p: Gm.paginas[k] || null }); L.push({ k: 'selos' }); L.push({ k: 'sair' }); return L; };
    const move = d => { const L = itens(), n = (sel + L.length + d) % L.length; if (n !== sel) { if (L[sel].k === 'pag' || L[n].k === 'pag') { vira = 1; viraDir = d; } sel = n; mud = t; sfx('move'); MSG8 = null; } };
    const w = { type: 'grim8',
      update() { t++; if (vira > 0) vira++; if (vira > 14) vira = 0; if (ocupado) return; const L = itens();
        if (sub) { const ops = sub.ops;
          if (navp('up')) { sub.i = (sub.i + ops.length - 1) % ops.length; sfx('move'); }
          if (navp('down')) { sub.i = (sub.i + 1) % ops.length; sfx('move'); }
          if (btnp('b')) { sfx('cancel'); sub = null; return; }
          if (btnp('a')) { const o = ops[sub.i]; if (o.disabled) { sfx('cancel'); return; } sfx('select'); const it = sub.it; sub = null;
            if (o.k === 'v') return;
            ocupado = true; (async () => { if (o.k === 'r') await escrever8(it.i); if (o.k === 'a') { Gm.paginas.splice(it.i, 1); sfx('cancel'); try { salvar3(); } catch (e) { } } ocupado = false; vira = 1; viraDir = 1; mud = t; })(); }
          return; }
        if (navp('up')) move(-1); if (navp('down')) move(1);
        if (btnp('b') || btnp('menu')) { sfx('cancel'); closeWin(this); res(); return; }
        if (btnp('a')) { const it = L[sel]; sfx('select');
          if (it.k === 'sair') { closeWin(this); res(); return; }
          if (it.k === 'pag' && it.p) { sub = { it, i: 0, ops: [{ k: 'r', label: 'Reescrever', d: 'Abre a mesa de escrever com esta página.' }, { k: 'a', label: 'Apagar', disabled: Gm.paginas.length <= 1, d: Gm.paginas.length <= 1 ? 'O Grimório precisa de pelo menos uma página.' : 'Raspa a página (não devolve a tinta).' }, { k: 'v', label: 'Voltar', d: '' }] }; return; }
          ocupado = true; (async () => { if (it.k === 'selos') await verSelos8(); else await escrever8(Gm.paginas.length); ocupado = false; mud = t; vira = 1; viraDir = 1; })(); } },
      draw() { try { this._d(); } catch (e) { console.error('grim15', e); bx.globalAlpha = 1; } },
      _d() {
        if (ocupado) return;
        dimTela7(); const { Wd, Hd, X, Y } = moldura7(), larga = Wd >= 330, L = itens(); if (sel >= L.length) sel = L.length - 1; const it = L[sel];
        const B = livro15(X, Y, Wd, Hd, !larga);
        txt('Grimório', X + 10, Y + 5, { col: '#f0d890' }); txt('Tinta ' + tintaTotal8(), X + Wd - 10, Y + 5, { align: 'right', col: '#f0d890' });
        const Lp = B.L, p = it && it.p, mostra = vira === 0 || vira > 11;
        if (!mostra) { virar15(B, vira / 14, viraDir); return; }
        magia15(B, t, p ? (larga ? Lp.x + Lp.w / 2 : Lp.x + 40) : null, larga ? B.top + 56 : B.top + 36, p ? ELX3[p.e1].c : null);
        // ESQUERDA: a página escolhida (círculo se traçando, nome, demonstração)
        if (mostra) {
          if (p) { const k01 = Math.min(1, (t - mud) / 24), c = custoPagina3(p, null);
            if (larga) { glifoNoPapel8(p, Lp.x + Lp.w / 2, B.top + 56, 96, { ink: TINTA15, cor: true, prog: k01 });
              txtCabe7(nomePagina3(p), Lp.x + 8, B.top + 108, Lp.w - 16, { col: escuro15(ELX3[p.e1].c) }); txtCabe7(nomeFus8(p) + ' · ' + c.ac + 'AÇ ' + c.pm + 'PM', Lp.x + 8, B.top + 119, Lp.w - 16, { col: SEPIA15 });
              bx.fillStyle = 'rgba(106,82,54,0.35)'; bx.fillRect(Lp.x + 10, B.top + 131, Lp.w - 20, 1); demo15(p, Lp.x + 4, B.top + 134, Lp.w - 8, B.bot - B.top - 146, t); }
            else { glifoNoPapel8(p, Lp.x + 40, B.top + 36, 64, { ink: TINTA15, cor: true, prog: k01 }); demo15(p, Lp.x + 80, B.top + 2, Lp.w - 84, 64, t); } }
          else if (larga) { const s = it && it.k === 'pag' ? '(página em branco)' : it && it.k === 'selos' ? 'Selos de fusão' : 'Fechar o livro'; txt(s, Lp.x + Lp.w / 2, B.top + 60, { align: 'center', col: FRACO15 });
            if (it && it.k === 'pag') txtLinhas7('Trace um círculo novo nesta página (1 a 4 tintas).', Lp.x + 10, B.top + 80, Lp.w - 20, 3, { col: SEPIA15, lh: 10 }); }
        }
        // DIREITA: o índice (ou o submenu da página)
        const Rp = B.Rr, LX = larga ? Rp.x + 8 : Lp.x + 8, LW = larga ? Rp.w - 16 : Lp.w - 16, LY = larga ? B.top + 6 : B.top + 72, LH = larga ? 15 : 12, fimP = B.bot - 4;
        const S = selos8(), nS = Object.keys(FUS8).filter(k => S[k]).length;
        if (sub) {
          txtCabe7(nomePagina3(sub.it.p), LX, LY, LW, { col: escuro15(ELX3[sub.it.p.e1].c) });
          sub.ops.forEach((o, j) => { const y = LY + 16 + j * LH, on = j === sub.i;
            if (on) { bx.fillStyle = 'rgba(168,120,200,0.30)'; bx.fillRect(LX - 3, y - 2, LW + 6, LH - 1); bx.fillStyle = '#c84a5a'; bx.fillRect(LX - 3, y - 2, 2, LH - 1); }
            txt(o.label, LX + 2, y, { col: o.disabled ? '#b0a090' : TINTA15 }); });
          const dy = LY + 20 + sub.ops.length * LH; txtLinhas7(sub.ops[sub.i].d || '', LX, dy, LW, 4, { col: SEPIA15, lh: 10 });
        } else {
          L.forEach((q, j) => { const y = LY + j * LH, on = j === sel;
            if (on) { bx.fillStyle = 'rgba(168,120,200,0.28)'; bx.fillRect(LX - 3, y - 2, LW + 6, LH - 1); bx.fillStyle = '#c84a5a'; bx.fillRect(LX - 3, y - 2, 2, LH - 1); }
            if (q.k === 'pag') { if (q.p) { const c = custoPagina3(q.p, null), dir = c.ac + 'AÇ ' + c.pm + 'PM', dw = lineW(rich(dir)); bx.fillStyle = escuro15(ELX3[q.p.e1].c); bx.fillRect(LX + 2, y + 1, 3, 7); if (q.p.e2) { bx.fillStyle = escuro15(ELX3[q.p.e2].c); bx.fillRect(LX + 5, y + 1, 2, 7); }
                txtCabe7((q.i + 1) + '. ' + nomePagina3(q.p), LX + 10, y, LW - dw - 14, { col: on ? TINTA15 : '#4a3a5a' }); txt(dir, LX + LW, y, { align: 'right', col: FRACO15 }); }
              else txtCabe7((q.i + 1) + '. (página em branco)', LX + 10, y, LW - 12, { col: '#a89070' }); }
            else if (q.k === 'selos') txtCabe7('Selos de fusão (' + nS + '/' + Object.keys(FUS8).length + ')', LX + 2, y, LW - 4, { col: '#8a5a10' });
            else txt('Fechar o livro', LX + 2, y, { col: SEPIA15 }); });
          const DY = LY + L.length * LH + 4; bx.fillStyle = 'rgba(106,82,54,0.35)'; bx.fillRect(LX, DY - 3, LW, 1);
          const nL = Math.max(1, Math.floor((fimP - DY - 2) / 11));
          if (MSG8 && MSG8.t++ < 300) txtLinhas7(MSG8.s, LX, DY, LW, nL, { col: '#8a5a10', lh: 11 });
          else { const d = !it ? '' : it.k === 'pag' ? (it.p ? descPagina3(it.p) : 'Trace um círculo novo nesta página (1 a 4 tintas).') : it.k === 'selos' ? 'As fusões que o baú sabe traçar, com o nome de cada uma. As que faltam: a Ofélia ensina uma por dia.' : 'Voltar. Na luta, o Grimório só lança as páginas escritas aqui.';
            txtPaginas7(d, LX, DY, LW, nL, t, { lh: 11, col: SEPIA15 }); }
        }
        if (vira > 0) virar15(B, vira / 14, viraDir);
      } };
    openWin(w);
  });
};
for (const L of [SEDE_EXTRA3, (typeof SEDE_SUB3 !== 'undefined' && Array.isArray(SEDE_SUB3)) ? SEDE_SUB3 : []]) for (const e of L) if (e && e.run && (e.k === 'grim8')) e.run = () => telaGrimorio8();
