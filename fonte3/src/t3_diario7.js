// ================= MISSÕES E MAPA NO MENU (pedido do usuário: "no menu, faltou só a tela de missões que tinha na T2, e
// um mapa (à medida que o jogador desbloqueia áreas)").
// MISSÕES (como o Diário da T2): abas EM ANDAMENTO / CONCLUÍDAS. Cada missão: tipo (PRINCIPAL / DO VALE / PEDIDO /
// REINOS / REPETÍVEL), de quem, descrição, etapas e barra de andamento. Regra da casa (o jogador gosta de SURPRESA): nas
// principais só aparecem as etapas FEITAS e a ATUAL; as que vêm depois ficam como "· · ·", sem nome.
// MAPA: abas VALE (o vale desenhado tile a tile: prédios, rio, árvores, você, gente; "!" no quadro de avisos quando há
// história, "?" em quem tem pedido aceito; lista dos lugares embaixo, o marcado pisca no mapa) e MUNDO (o pergaminho
// do Vão: só os lugares onde o baú já esteve aparecem com nome; os que o Vão ainda não lembra são "?" apagados; "!" onde
// há missão aberta). Os dois no menu do vale, logo depois de "Grupo e equipamento".

// ---------- as missões ----------
const fl7 = k => !!(G.flags || {})[k];
const PRINC7 = [
  { cap: 'Prólogo', tit: 'O Baú do Vão', vis: () => true, feita: () => fl7('c1Fim3'), desc: 'Um ano depois do Farol. Um vale sem nome, do lado de fora do Vão, e o primeiro prego.',
    passos: [['A fama do baú', () => fl7('c1Montagem3')], ['A primeira manhã no vale', () => fl7('c1Manha3')], ['Os cães na clareira', () => fl7('c1Luta3')], ['Uma visita com régua', () => fl7('c1Otavio3')]] },
  { cap: 'Capítulo 2', tit: 'O Vale Sem Nome', vis: () => fl7('c2Init3'), feita: () => fl7('c2Fim3'), desc: 'Dar nome ao vale, erguer o que proteger e descobrir quem anda pela estrada à noite.',
    passos: [['Dar nome ao vale', () => fl7('c2Nome3')], ['A primeira expedição', () => (G.flags.c2Exp3 || 0) >= 1], ['O caderno do Otávio', () => fl7('c2Estudo3')], ['Fogueira, paliçada e torre', () => temPred3('fogueira') && temPred3('palicada') && temPred3('torre')], ['A noite da estrada', () => fl7('c2Ataque3')]] },
  { cap: 'Capítulo 3', tit: 'A Cadeira do Mar', vis: () => fl7('c2Fim3'), feita: () => fl7('c3Fim3'), desc: 'Um ovo frio dentro do baú, uma carta de Auren e uma Audiência que não dá para recusar.',
    passos: [['O ovo e o frio', () => fl7('c3Ovo3')], ['O Número Trinta', () => fl7('c3Tiago3')], ['A estrada de Auren', () => fl7('c3Estrada3')]] },
  { cap: 'Capítulo 4', tit: 'O Ninho do Norte', vis: () => fl7('c3Fim3'), feita: () => fl7('c4Fim3'), desc: 'A casca rachou. Para o filhote nascer, só a montanha dos dragões.',
    passos: [['A casca rachou', () => fl7('c4Rachou3')], ['O Passo Gelado', () => fl7('c4Chegou3')]] },
  { cap: 'Capítulo 5', tit: 'A Hora Guardada', vis: () => fl7('c4Fim3'), feita: () => fl7('c5Fim3'), desc: 'Um nome no Grimório, uma cadeira riscada em Auren e alguma coisa que conta o tempo debaixo do Salão.',
    passos: [['Um nome no Grimório', () => fl7('c5Batizar3')], ['A cadeira riscada', () => fl7('c5Lobo3')], ['A Cisterna do Relógio', () => fl7('c5Amp3')]] },
  { cap: 'Capítulo 6', tit: 'Os reinos pedem', vis: () => fl7('c6Init') || (fl7('c5Fim3') && fl7('casaBau6') && fl7('oficina6')), feita: () => false, desc: 'A Concha-que-Canta não para de chamar. Cada reino tem uma ferida, e todas têm o mesmo cheiro.',
    passos: [['Ouvir a Concha', () => fl7('c6Init')], ['Salgema: o mar calado', () => fl7('c6Santa')]] }
];
const VALE7 = [
  { quem: 'o vale', tit: 'O 31 sai do Vão', vis: () => fl7('c5Fim3'), feita: () => fl7('ruas31'), desc: 'O vale virou vila. Os do ônibus podem, enfim, ter casa.', passos: [['Levar os do ônibus para fora do Vão', () => fl7('ruas31')]] },
  { quem: 'o vale', tit: 'Um pano sobre o barracão', vis: () => fl7('c5Fim3'), feita: () => fl7('casaBau6'), desc: 'Faz dias que o vale cochicha e esconde alguma coisa debaixo de um pano.', passos: [['Ver o que tem debaixo do pano', () => fl7('casaBau6')]] },
  { quem: 'o Conselho', tit: 'O Conselho do Motor', vis: () => fl7('ruas31') && fl7('casaBau6'), feita: () => fl7('oficina6'), desc: 'Cinco pessoas, um caderno e uma pergunta: o que dá para aprender com o 31?', passos: [['Sentar com o Conselho', () => fl7('oficina6')]] },
  { quem: 'a Oficina do 31', tit: 'Os estudos do 31', vis: () => fl7('oficina6'), feita: () => typeof ORD6 !== 'undefined' && ORD6.every(temInv6), desc: 'Cada peça do ônibus, estudada na bancada, vira uma invenção do vale. Escolha na Oficina; fica pronto descansando.',
    passos: () => typeof ORD6 === 'undefined' ? [] : ORD6.map(k => [INV6[k].nm, () => temInv6(k)]) },
  { quem: 'o Norte', tit: 'Um recado do Norte', vis: () => fl7('c5Fim3') && !!filhote3() && fl7('casaBau6'), feita: () => fl7('formaDragao6'), desc: 'O Brann voltou com um recado que não é dele.', passos: [['Ouvir o recado', () => fl7('formaDragao6')]] },
  { quem: 'as criaturas', tit: 'O Laço do Vão', rep: true, vis: () => typeof laco7 === 'function' && ((G.criaturas || []).length > 0 || laco7() > 0), feita: () => typeof nivelLaco7 === 'function' && nivelLaco7() >= 5,
    desc: 'Entrar no próprio Vão e passar um tempo com as criaturas (Formação e criaturas > Entrar no Vão). Uma vez por dia cada uma.',
    passos: () => typeof NOME_LACO7 === 'undefined' ? [] : [1, 2, 3, 4, 5].map(n => [NOME_LACO7[n] + ': ' + EFEITO_LACO7[n], () => nivelLaco7() >= n]) }
];
const REINO_FEITO7 = { salgema: () => fl7('c6Santa'), vidro: () => fl7('c6Vidro'), forja: () => fl7('c6Forja'), norte: () => fl7('c6Norte'), sul: () => fl7('c6Sul') };
function missoes7() {
  const L = [];
  for (const m of PRINC7) if (m.vis()) L.push(Object.assign({ tipo: 'main' }, m));
  for (const m of VALE7) if (m.vis()) L.push(Object.assign({ tipo: m.rep ? 'rep' : 'vale' }, m));
  if (typeof PEDIDO5 !== 'undefined') for (const [k, Pd] of Object.entries(PEDIDO5)) { if (!G.flags['ped5_' + k]) continue; const nm = (M3[k] && M3[k].nome) || k, custo = Pd.custo ? custoTxt3(Pd.custo) : Pd.cobres ? Pd.cobres + ' cobres' : Pd.condTxt || '';
    L.push({ tipo: 'ped', quem: nm, tit: 'Pedido: ' + nm, desc: '"' + Pd.txt + '"', feita: () => fl7(Pd.flag), passos: [['Ouvir ' + nm, () => true], [Pd.busca ? 'Procurar pelo vale' : custo ? 'Levar: ' + custo : 'Ajudar', () => fl7(Pd.flag)]] }); }
  if (fl7('sinais6') && typeof SINAL6 !== 'undefined') for (const k of ['salgema', 'vidro', 'forja', 'norte', 'sul']) {
    const nm = (REINOS6[k] || {}).nm || k; L.push({ tipo: 'reino', quem: nm, tit: nm, desc: SINAL6[k], feita: REINO_FEITO7[k], passos: [[MISSAO6[k].replace(/^MISSÃO \(Cap\. 6\):\s*/, ''), REINO_FEITO7[k]]] }); }
  return L;
}
function passos7(m) { const p = typeof m.passos === 'function' ? m.passos() : (m.passos || []); return p.length ? p : [['Concluir', () => m.feita()]]; }
const COR_TIPO7 = { main: '#ffd060', vale: '#8fe3d8', ped: '#7ad8ff', reino: '#ff9a7a', rep: '#c8a8ff' };
const NOME_TIPO7 = { main: 'PRINCIPAL', vale: 'DO VALE', ped: 'PEDIDO', reino: 'REINOS', rep: 'REPETÍVEL' };
function iconeMissao7(x, y, tipo, feita) {
  const cor = feita ? '#5aa870' : COR_TIPO7[tipo]; bx.fillStyle = cor; bx.fillRect(x, y + 1, 7, 9); bx.fillStyle = '#0e0a1a';
  if (feita) { bx.fillRect(x + 1, y + 5, 1, 1); bx.fillRect(x + 2, y + 6, 1, 1); bx.fillRect(x + 3, y + 5, 1, 1); bx.fillRect(x + 4, y + 4, 1, 1); bx.fillRect(x + 5, y + 3, 1, 1); }
  else if (tipo === 'main') { bx.fillRect(x + 3, y + 2, 1, 5); bx.fillRect(x + 3, y + 8, 1, 1); }
  else { bx.fillRect(x + 2, y + 2, 3, 1); bx.fillRect(x + 4, y + 3, 1, 2); bx.fillRect(x + 3, y + 5, 1, 2); bx.fillRect(x + 3, y + 8, 1, 1); }
}
function telaMissoes7() {
  return new Promise(res => {
    let aba = 0, sel = 0, t = 0, mud = 0, L = [];
    const recarrega = () => { const T = missoes7(); L = T.filter(m => aba === 0 ? !m.feita() : m.feita()); if (aba === 0) L.sort((a, b) => (a.tipo === 'main' ? 0 : 1) - (b.tipo === 'main' ? 0 : 1)); else L.reverse(); sel = Math.min(sel, Math.max(0, L.length - 1)); };
    recarrega();
    const w = { type: 'missoes7',
      update() { t++;
        if (btnp('left') || btnp('right')) { aba = 1 - aba; sel = 0; recarrega(); mud = t; sfx('select'); }
        if (L.length && navp('up')) { sel = (sel + L.length - 1) % L.length; mud = t; sfx('move'); }
        if (L.length && navp('down')) { sel = (sel + 1) % L.length; mud = t; sfx('move'); }
        if (btnp('b') || btnp('a') || btnp('menu')) { sfx('cancel'); closeWin(this); res(); } },
      draw() { try { this._d(); } catch (e) { console.error('missoes7', e); bx.globalAlpha = 1; } },
      _d() {
        dimTela7(); const { Wd, Hd, X, Y } = moldura7();
        bx.fillStyle = '#0e0a1a'; bx.fillRect(X + 2, Y + 2, Wd - 4, Hd - 4); box(X, Y, Wd, Hd);
        if (!this._n || this._nT !== mud) { const T0 = missoes7(), a = T0.filter(m => !m.feita()).length; this._n = [a, T0.length - a]; this._nT = mud; }
        const abas = [['EM ANDAMENTO', this._n[0]], ['CONCLUÍDAS', this._n[1]]]; let ax = X + 8;
        abas.forEach(([nm, n], j) => { const s = nm + ' ' + n, wv = lineW(rich(s)) + 12, on = j === aba; box(ax, Y + 6, wv, 15, { fill: on ? 'rgba(255,122,168,0.25)' : 'rgba(20,16,36,0.9)', edge: on ? UIC.accent : '#4a4258', bw: 1 }); txt(s, ax + 6, Y + 8, { col: on ? '#ffffff' : '#8a8099' }); ax += wv + 4; });
        if (ax + 24 < X + Wd - 8) txt('< >', X + Wd - 8, Y + 9, { align: 'right', col: '#8a8099' });
        const LY = Y + 26;
        if (!L.length) { txtLinhas7(aba === 0 ? 'Nenhuma missão em andamento.' : 'Nenhuma missão concluída ainda.', X + 10, LY + 4, Wd - 20, 2, { col: '#8a8099' }); return; }
        const VIS = Wd >= 330 ? 6 : 5, sc = Math.max(0, Math.min(sel - Math.floor(VIS / 2), L.length - VIS));
        for (let i = 0; i < VIS && i + sc < L.length; i++) { const k = i + sc, m = L[k], yy = LY + i * 12, on = k === sel, ps = passos7(m), f = ps.filter(p => p[1]()).length, feita = m.feita();
          if (on) { bx.fillStyle = UIC.sel; bx.fillRect(X + 4, yy - 1, Wd - 8, 12); bx.fillStyle = COR_TIPO7[m.tipo]; bx.fillRect(X + 4, yy - 1, 2, 12); }
          iconeMissao7(X + 10, yy, m.tipo, feita);
          const bw = 34; txtCabe7(m.tit, X + 21, yy, Wd - 21 - bw - 16, { col: feita ? '#8aa890' : on ? '#ffffff' : '#c8d4dc' });
          const bxx = X + Wd - 10 - bw; bx.fillStyle = '#05030a'; bx.fillRect(bxx, yy + 4, bw, 4); bx.fillStyle = feita ? '#5aa870' : COR_TIPO7[m.tipo]; bx.fillRect(bxx, yy + 4, Math.round(bw * (feita ? 1 : f / Math.max(1, ps.length + (m.tipo === 'main' ? 1 : 0)))), 4); }
        if (L.length > VIS) txt((sel + 1) + '/' + L.length, X + Wd - 8, LY + VIS * 12, { align: 'right', col: '#6a6078' });
        // detalhe
        const m = L[sel], feita = m.feita(), cor = feita ? '#5aa870' : COR_TIPO7[m.tipo], DY = LY + VIS * 12 + 12, k01 = Math.min(1, (t - mud) / 8);
        bx.fillStyle = 'rgba(143,227,216,0.25)'; bx.fillRect(X + 6, DY - 3, Wd - 12, 1); bx.globalAlpha = k01;
        let y = DY; txtCabe7(NOME_TIPO7[m.tipo] + ' · ' + (m.tipo === 'main' ? m.cap : m.quem || ''), X + 8, y, Wd - 16, { col: cor }); y += 12;
        const yDesc = y; y += 0;
        // etapas: feitas com visto, a atual com seta; nas principais as futuras ficam escondidas
        const ps = passos7(m), lh = 10, fim = Y + Hd - 6; let mostra = [];
        const iAtual = ps.findIndex(p => !p[1]());
        ps.forEach((p, j) => { const ok = p[1](); if (ok) mostra.push(['ok', p[0]]); else if (j === iAtual) mostra.push(['atual', m.tipo === 'main' && proximaHistoria3() ? proximaHistoria3().nm : p[0]]); else if (m.tipo !== 'main') mostra.push(['falta', p[0]]); });
        if (m.tipo === 'main' && !feita) { if (iAtual < 0) { const h = proximaHistoria3(); mostra.push(['atual', h ? h.nm : 'Seguir em frente']); } mostra.push(['seg', '· · ·']); }
        { const nDesc = wrapRich(rich(m.desc), Math.max(4, Math.floor((Wd - 16) / 6))).length, livres = Math.floor((fim - yDesc) / 10) - mostra.length - 1, dl = Math.max(2, Math.min(nDesc, livres));
          y = yDesc + txtLinhas7(m.desc, X + 8, yDesc, Wd - 16, dl, { col: '#d8d0e0', lh: 10 }) * 10 + 4; }
        const maxL2 = Math.max(1, Math.floor((fim - y) / lh));
        if (mostra.length > maxL2) { const maxL = maxL2, nOk = mostra.filter(q => q[0] === 'ok').length, corte = Math.min(nOk, mostra.length - maxL + 1); if (corte > 0) mostra = [['ok', corte + ' etapa' + (corte > 1 ? 's' : '') + ' feita' + (corte > 1 ? 's' : '')]].concat(mostra.slice(corte)); if (mostra.length > maxL) mostra = mostra.slice(0, maxL - 1).concat([['seg', '+' + (mostra.length - maxL + 1)]]); }
        mostra.forEach(([q, s], j) => { const yy = y + j * lh, cc = q === 'ok' ? '#6a8a70' : q === 'atual' ? '#ffffff' : '#8a8099';
          if (q === 'ok') { bx.fillStyle = '#5aa870'; bx.fillRect(X + 10, yy + 2, 6, 6); bx.fillStyle = '#0e0a1a'; bx.fillRect(X + 11, yy + 5, 1, 1); bx.fillRect(X + 12, yy + 6, 1, 1); bx.fillRect(X + 13, yy + 5, 1, 1); bx.fillRect(X + 14, yy + 4, 1, 1); }
          else if (q === 'atual') { const o = Math.floor(t / 12) % 2; bx.fillStyle = cor; bx.fillRect(X + 10 + o, yy + 2, 2, 6); bx.fillRect(X + 12 + o, yy + 3, 2, 4); bx.fillRect(X + 14 + o, yy + 4, 1, 2); }
          else if (q === 'falta') { bx.fillStyle = '#6a6078'; bx.fillRect(X + 10, yy + 2, 6, 1); bx.fillRect(X + 10, yy + 7, 6, 1); bx.fillRect(X + 10, yy + 2, 1, 6); bx.fillRect(X + 15, yy + 2, 1, 6); }
          txtCabe7(s, X + 20, yy, Wd - 28, { col: cc }); });
        bx.globalAlpha = 1;
      } };
    openWin(w);
  });
}

// ---------- o mapa ----------
const COR_TILE7 = { grama: '#3a6a34', terra: '#8a6a44', praca: '#a89878', agua: '#3a6aa8' };
const COR_OBJ7 = { barracao: '#8a5a3a', casa: '#a85a40', tenda: '#c8b890', cozinha: '#9a6040', forja: '#6a5a5a', torre: '#7a6a5a', ninho: '#c89a30', ninhoP: '#c89a30', relogio: '#c8a050', oficina6: '#7a6a5a', moinho6: '#9a8a7a', viveiro7: '#6a4428', onibus: '#d8c040', estufa: '#8ac8a0', fogueira: '#ff9a40', poco: '#7a8a9a', quadro: '#c8a050', obras: '#a08060', placa: '#a08060', portao: '#c8a050', mesa: '#7a5a3a', varal: '#e8e0d0', barraca: '#b8a888', lampiao: '#ffe080', banco: '#7a5a3a', estaca: '#5a4030', carroca6: '#8a6040' };
function miniVale7(s) {
  const k = 'mv7' + s + '|' + VMG.sig; if (A3[k]) return A3[k];
  const c = mk(VMW * s, VMH * s), x = c.getContext('2d');
  for (let j = 0; j < VMH; j++) for (let i = 0; i < VMW; i++) { const tt = (VMG.t[j] || [])[i]; x.fillStyle = COR_TILE7[tt] || '#2a4a2a'; x.fillRect(i * s, j * s, s, s); if (VMG.solido[j] && VMG.solido[j][i] && tt === 'grama') { x.fillStyle = '#1e3a1e'; x.fillRect(i * s, j * s, s, s); } }
  for (const o of VMG.objs) { if (o.k === 'estaca') { x.fillStyle = '#4a3020'; x.fillRect(o.x * s, o.y * s, s, s); continue; } x.fillStyle = COR_OBJ7[o.k] || '#8a7a6a'; x.fillRect(o.x * s, o.y * s, o.w * s, o.h * s); x.fillStyle = 'rgba(0,0,0,0.35)'; x.fillRect(o.x * s, (o.y + o.h) * s - 1, o.w * s, 1); }
  return A3[k] = c;
}
function lugaresVale7() {
  const vistos = new Set(), L = [];
  for (const o of VMG.objs || []) { if (!o.nome || ['banco', 'estaca', 'lampiao', 'barraca'].includes(o.k)) continue; const nm = o.nome; if (o.k === 'casa' && !o.placa) { if (vistos.has('casas')) continue; vistos.add('casas'); L.push({ nm: 'Casas dos moradores', o, todas: true }); continue; } if (vistos.has(nm)) continue; vistos.add(nm); L.push({ nm, o }); }
  return L;
}
function telaMapa7() {
  return new Promise(res => {
    let aba = 0, sel = 0, t = 0; const LV = lugaresVale7(), KM = Object.keys(VIAGEM6).filter(k => VIAGEM6[k].tem() || (fl7('sinais6') && k !== 'vale'));
    const w = { type: 'mapa7',
      update() { t++; const n = aba === 0 ? LV.length : KM.length;
        if (btnp('left') || btnp('right')) { aba = 1 - aba; sel = 0; sfx('select'); }
        if (n && navp('up')) { sel = (sel + n - 1) % n; sfx('move'); } if (n && navp('down')) { sel = (sel + 1) % n; sfx('move'); }
        if (btnp('b') || btnp('a') || btnp('menu')) { sfx('cancel'); closeWin(this); res(); } },
      draw() { try { this._d(); } catch (e) { console.error('mapa7', e); bx.globalAlpha = 1; } },
      _d() {
        dimTela7(); const { Wd, Hd, X, Y } = moldura7();
        bx.fillStyle = '#0e0a1a'; bx.fillRect(X + 2, Y + 2, Wd - 4, Hd - 4); box(X, Y, Wd, Hd);
        let ax = X + 8; [nomeVila3() || 'O VALE', 'O MUNDO'].forEach((nm, j) => { const s = cabe7(nm.toUpperCase(), 90), wv = lineW(rich(s)) + 12, on = j === aba; box(ax, Y + 6, wv, 15, { fill: on ? 'rgba(255,122,168,0.25)' : 'rgba(20,16,36,0.9)', edge: on ? UIC.accent : '#4a4258', bw: 1 }); txt(s, ax + 6, Y + 8, { col: on ? '#ffffff' : '#8a8099' }); ax += wv + 4; });
        const hr = horaFmt3(); if (ax + lineW(rich(hr)) + 12 < X + Wd - 8) txt(hr, X + Wd - 8, Y + 9, { align: 'right', col: G.humano3 ? '#ffd060' : '#9ab0ff' });
        const AX = X + 6, AY = Y + 25, AW = Wd - 12, AH = Wd >= 330 ? 132 : 112;
        bx.fillStyle = '#07050c'; bx.fillRect(AX, AY, AW, AH); bx.strokeStyle = 'rgba(143,227,216,0.35)'; bx.strokeRect(AX + 0.5, AY + 0.5, AW - 1, AH - 1);
        bx.save(); bx.beginPath(); bx.rect(AX + 1, AY + 1, AW - 2, AH - 2); bx.clip();
        let desc = '', titulo = '';
        if (aba === 0) {
          const s = Math.max(2, Math.min(6, Math.floor(Math.min((AW - 4) / VMW, (AH - 4) / VMH)))), img = miniVale7(s), ox = Math.round(AX + (AW - img.width) / 2), oy = Math.round(AY + (AH - img.height) / 2);
          bx.fillStyle = 'rgba(0,0,0,0.55)'; bx.fillRect(ox + 3, oy + 3, img.width, img.height); bx.drawImage(img, ox, oy); bx.strokeStyle = 'rgba(232,210,160,0.4)'; bx.strokeRect(ox - 0.5, oy - 0.5, img.width + 1, img.height + 1);
          const L = LV[sel];
          if (L) { const alvos = L.todas ? VMG.objs.filter(o => o.k === 'casa' && !o.placa) : [L.o], a = 0.5 + 0.5 * Math.sin(t * 0.2);
            for (const o of alvos) { bx.globalAlpha = a; bx.strokeStyle = '#ffffff'; bx.strokeRect(ox + o.x * s - 1.5, oy + o.y * s - 1.5, o.w * s + 3, o.h * s + 3); bx.globalAlpha = 1; } titulo = L.nm; desc = descLugar7(L.o); }
          // gente
          for (const n of VM.npcs || []) { if (n.sumiu) continue; const px = ox + n.x / 16 * s, py = oy + n.y / 16 * s; bx.fillStyle = n.k === 'lume' ? '#ffb8d0' : n.k === 'filhote' ? '#ffb040' : '#e8e0d0'; bx.fillRect(Math.round(px) - 1, Math.round(py) - 2, 2, 2);
            const pd = n.def && PEDIDO5 && PEDIDO5[n.k]; if (pd && G.flags['ped5_' + n.k] && !G.flags[pd.flag]) marca7(Math.round(px), Math.round(py) - 4, '?', '#7ad8ff', t); }
          // "!" no quadro de avisos quando há história
          const q = VMG.objs.find(o => o.k === 'quadro'); if (q && proximaHistoria3()) marca7(ox + q.x * s + s / 2, oy + q.y * s - 2, '!', '#ffd060', t);
          // você
          const vx = ox + VM.px / 16 * s, vy = oy + VM.py / 16 * s, r1 = 3 + (t * 0.25) % 5; bx.globalAlpha = 1 - ((t * 0.25) % 5) / 5; bx.strokeStyle = '#ff7aa8'; bx.beginPath(); bx.arc(vx, vy - 1, r1, 0, 7); bx.stroke(); bx.globalAlpha = 1;
          bx.fillStyle = '#000'; bx.fillRect(Math.round(vx) - 3, Math.round(vy) - 4, 7, 6); bx.fillStyle = '#a8683a'; bx.fillRect(Math.round(vx) - 2, Math.round(vy) - 3, 5, 4); bx.fillStyle = '#ffd060'; bx.fillRect(Math.round(vx), Math.round(vy) - 2, 1, 2);
        } else {
          const M = mapaMundo6(AW - 2, AH - 2); bx.drawImage(M, AX + 1, AY + 1);
          KM.forEach((k, j) => { const b = VIAGEM6[k], px = AX + 1 + b.x * (AW - 2), py = AY + 1 + b.y * (AH - 2), tem = b.tem(), on = j === sel;
            if (tem) { luz3(px, py, on ? 14 : 8, '#ffb040', on ? 0.5 : 0.25); bx.fillStyle = k === 'vale' ? '#7a1a2a' : '#c89a30'; bx.fillRect(Math.round(px) - 2, Math.round(py) - 2, 5, 5); bx.fillStyle = '#fff0c0'; bx.fillRect(Math.round(px), Math.round(py), 1, 1); }
            else { bx.fillStyle = 'rgba(90,70,50,0.6)'; bx.fillRect(Math.round(px) - 2, Math.round(py) - 2, 5, 5); }
            if (REINO_FEITO7[k] && fl7('sinais6') && !REINO_FEITO7[k]()) marca7(Math.round(px), Math.round(py) - 6, '!', '#ff9a7a', t);
            if (k === 'vale') marca7(Math.round(px), Math.round(py) - 6, '', '#ff7aa8', t, true);
            if (on) { const r = 6 + Math.sin(t / 6) * 1.5; bx.strokeStyle = tem ? '#ff5a3a' : '#8a7a6a'; bx.beginPath(); bx.arc(px, py, r, 0, 7); bx.stroke(); } });
          const b = VIAGEM6[KM[sel]]; if (b) { titulo = b.tem() ? b.nm() : '???'; desc = b.tem() ? b.d() + (REINO_FEITO7[KM[sel]] && fl7('sinais6') && !REINO_FEITO7[KM[sel]]() ? ' MISSÃO aberta aqui.' : '') : (REINO_FEITO7[KM[sel]] && fl7('sinais6') ? 'Um pedido chegou daqui. O Vão ainda não conhece o caminho: o primeiro passo é a pé.' : 'O Vão ainda não lembra este lugar.'); }
        }
        bx.restore();
        // lista + descrição
        const LY = AY + AH + 5, nome = aba === 0 ? (LV.length + ' lugares') : (KM.filter(k => VIAGEM6[k].tem()).length + ' de ' + Object.keys(VIAGEM6).length + ' lugares no Vão');
        txtCabe7(titulo || '', X + 8, LY, Wd - 16 - lineW(rich(nome)) - 8, { col: '#ffd890' }); txt(nome, X + Wd - 8, LY, { align: 'right', col: '#6a6078' });
        txtLinhas7(desc || '', X + 8, LY + 12, Wd - 16, Math.max(1, Math.floor((Y + Hd - 6 - (LY + 12)) / 10)), { col: '#b8aecb', lh: 10 });
      } };
    openWin(w);
  });
}
function marca7(x, y, ch, cor, t, voce) {
  const b = Math.round(Math.sin(t * 0.15) * 1.5);
  if (voce) { bx.fillStyle = cor; bx.fillRect(x - 1, y - 3 + b, 3, 3); bx.fillRect(x, y + b, 1, 2); return; }
  bx.fillStyle = '#05030a'; bx.fillRect(x - 3, y - 9 + b, 7, 9); bx.fillStyle = cor; bx.fillRect(x - 2, y - 8 + b, 5, 7); bx.fillStyle = '#05030a';
  if (ch === '!') { bx.fillRect(x, y - 7 + b, 1, 3); bx.fillRect(x, y - 3 + b, 1, 1); } else { bx.fillRect(x - 1, y - 7 + b, 3, 1); bx.fillRect(x + 1, y - 6 + b, 1, 1); bx.fillRect(x, y - 5 + b, 1, 1); bx.fillRect(x, y - 3 + b, 1, 1); }
}
const DESC_LUG7 = { barracao: 'Onde tudo começou. Hoje, a casa do baú.', tenda: 'A tenda do Otávio: livros, réguas e teorias.', cozinha: 'O Seu Afonso alimenta o vale aqui.', forja: 'A forja da Rita: equipamento.', torre: 'A torre de vigia.', ninho: 'O ninho do filhote.', ninhoP: 'O cesto do ovo.', relogio: 'O relógio da praça.', oficina6: 'A Oficina do 31: estudos e invenções.', moinho6: 'O moinho de engrenagens.', viveiro7: 'O Viveiro do Baú: as criaturas que o baú não leva.', onibus: 'O 31.', estufa: 'A estufa do Musgo.', fogueira: 'A fogueira comunal.', poco: 'O poço.', quadro: 'Quadro de avisos: a próxima história começa aqui.', obras: 'Mesa de obras: construir.', placa: 'A placa com o nome do vale.', portao: 'Saída do vale: expedições e o Vão.', mesa: 'A mesa comprida.', varal: 'O varal da Dona Zélia.', casa: 'Casa de morador.', carroca6: 'A carroça de roda de seiva.' };
function descLugar7(o) { if (!o) return ''; if (o.k === 'barracao' && G.flags.casaBau6) return 'A Casa do Baú: descansar, a Lume, as formas, salvar.'; if (o.k === 'quadro') return proximaHistoria3() ? 'Quadro de avisos. Tem história esperando: ' + proximaHistoria3().nm + '.' : 'Quadro de avisos. Nada urgente agora.'; return DESC_LUG7[o.k] || o.nome || ''; }

// ---------- no menu do vale, logo depois de "Grupo e equipamento" ----------
SEDE_EXTRA3.unshift({ k: 'mapa7', label: 'Mapa', d: 'O vale e o mundo que o Vão lembra. "!" onde há história, "?" onde há pedido.', run: telaMapa7 },
  { k: 'missoes7', label: 'Missões', d: 'Diário: o que está em andamento, o que já foi feito, e as etapas de cada uma.', run: telaMissoes7 });

// a descrição da viagem pelo Vão também não vaza mais da caixa
{ const _tv7 = telaViagem6; telaViagem6 = function () { const _t = txt; let dentro = false;
  txt = function (s, x, y, o = {}) { if (dentro && o && o.w && o.w > 60) { const mw = W - 16 - 12; return txtLinhas7(s, x, y, mw, 2, { col: o.col }); } return _t.apply(this, arguments); };
  dentro = true; const p = _tv7.apply(this, arguments); return p.finally(() => { txt = _t; }); }; }
