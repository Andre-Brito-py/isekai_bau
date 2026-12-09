// ================= O GRIMÓRIO FORA DA LUTA (pedido do usuário: "não gosto muito da ideia de criar as magias durante as
// lutas, crie um menu onde o jogador pode editar o grimório fora dela, e que funcione da mesma forma que na T2, podendo ver
// os círculos mágicos sendo criados e com nomes específicos das combinações dos elementos nos Sigilos").
// - MENU do vale > GRIMÓRIO: as páginas (até 6) com o círculo desenhado no papel; escolher uma abre a MESA DE ESCREVER.
// - MESA (igual à T2): Sigilo, 2º sigilo, Sinais (forma), Marca, Tamanho; o círculo muda AO VIVO no papel. Depois o
//   jogador TRAÇA O ANEL girando o direcional (A = traçar devagar, sem bônus). Traço firme = página 8% mais forte.
// - FUSÃO tem NOME (os da T2: Vapor, Orvalho, Brasa Viva, Tempestade, Vidro, Granizo, Estrela Negra...; e os novos da T3
//   com Faísca e Vão). Fusão sem nome "não fecha"; fusão com nome que o baú ainda não sabe = "???" (falta o SELO).
//   Selos: os da T2 (herança), 4 de saída, e a Ofélia ensina um por dia junto com as tintas.
// - TINTA: escrever gasta 1 (+1 fusão/dobro, +1 marca, +1 círculo grande). Usa a tinta do Grimório e, se faltar, os
//   frascos de Tinta de Superfície da mochila. Reescrever igual não gasta. Apagar não gasta.
// - Na LUTA o Grimório só LANÇA (não escreve mais). Ao lançar, o círculo da página aparece sendo traçado sobre o baú.

const SIG8 = {
  brasa: ["....#....", "...##....", "...#.#...", "..#..#.#.", ".#..#..#.", ".#.#.#.#.", ".#..#..#.", "..#...#..", "...###..."],
  geada: ["....#....", ".#..#..#.", "..#.#.#..", "...###...", "####.####", "...###...", "..#.#.#..", ".#..#..#.", "....#...."],
  seiva: ["....#....", "...#.#...", "..#.#.#..", "..#.#.#..", "...###...", "....#....", ".##.#.##.", "...###...", "....#...."],
  fuligem: ["..#####..", ".#.....#.", "#..###..#", "#.#...#.#", "#.#.#.#.#", "#.#..#..#", "#..#....#", ".#..####.", "..#......"],
  areia: ["#########", ".#.....#.", "..#...#..", "...#.#...", "....#....", "...#.#...", "..#.#.#..", ".#.###.#.", "#########"],
  ambar: ["...###...", "..#...#..", ".#.#.#.#.", "#...#...#", "#..###..#", ".#..#..#.", "..#...#..", "...#.#...", "....#...."],
  sal: ["....#....", "..##.##..", "##.....##", "#.##.##.#", "#...#...#", "#...#...#", "#...#...#", ".##.#.##.", "...###..."],
  faisca: [".....#...", "....#....", "...#.....", "..####...", "....#....", "...#.....", "..#......", ".#.......", "........."],
  sombra: ["...###...", ".##...#..", ".#.....#.", "#.......#", "#.......#", ".#.#.#.#.", "..#.#.#..", ".........", "........."],
  vento: [".........", ".######..", ".......#.", "..####.#.", "......#..", ".#####...", ".....#...", "..###....", "........."],
  polvora: ["......#..", ".....#...", "...###...", "..#####..", ".#######.", ".#######.", ".#######.", "..#####..", "...###..."],
  canto: ["....###..", "....#.#..", "....#.#..", "....#.#..", "....#....", "..###....", ".####....", "..##.....", "........."],
  ceu: ["....#....", ".#..#..#.", "..#...#..", "....#....", "##.###.##", "....#....", "..#...#..", ".#..#..#.", "....#...."],
  vao: ["...###...", "..#...#..", "..#.#.#..", "..#...#..", "...#.#...", "...#.#...", "..##.##..", "..#...#..", "..#####.."]
};
const SINAL8 = {
  dardo: ['..#..', '.###.', '#.#.#', '..#..', '..#..'], onda: ['.....', '.#...', '#.#.#', '...#.', '.....'], veu: ['#...#', '#...#', '.#.#.', '..#..', '.....'],
  corrente: ['#.#..', '.#.#.', '..#.#', '.#.#.', '#.#..'], ancora: ['..#..', '.###.', '..#..', '#.#.#', '.###.'], mina: ['.#.#.', '#####', '.###.', '#####', '.#.#.'],
  coro: ['#.#.#', '#.#.#', '.#.#.', '.....', '.....'], chave: ['.##..', '#..#.', '.##..', '..###', '..#.#']
};
const MODSIG8 = { foco: ['.#.', '###', '.#.'], eco: ['#.#', '...', '#.#'], selo: ['###', '#.#', '###'], dreno: ['#.#', '.#.', '.#.'], bandeira: ['##.', '##.', '#..'], nome: ['#..', '##.', '#.#'] };
const TAM8 = { p: 15, m: 19, g: 23 };
// as FUSÕES com nome (chave em ordem alfabética)
const FUS8 = {
  'brasa+geada': { nm: 'Vapor', d: 'escalda: fogo e gelo juntos, pega as duas fraquezas' },
  'geada+seiva': { nm: 'Orvalho', d: 'gelo que gela e cura um pouco quem está do seu lado' },
  'brasa+seiva': { nm: 'Brasa Viva', d: 'o fogo que planta: queima e devolve vida' },
  'faisca+geada': { nm: 'Tempestade', d: 'granizo com raio: deixa lento e atordoa' },
  'brasa+faisca': { nm: 'Relâmpago Rubro', d: 'raio quente: queima e atordoa; acende a água' },
  'faisca+seiva': { nm: 'Pulso Verde', d: 'choque de seiva: atordoa e cura os aliados na área' },
  'brasa+vao': { nm: 'Sol Engolido', d: 'uma brasa que cai para dentro: puxa todos para o centro e queima' },
  'geada+vao': { nm: 'Inverno Oco', d: 'o frio do fundo: puxa e deixa lento' },
  'seiva+vao': { nm: 'Raiz do Fundo', d: 'raízes que vêm do Vão: puxam, prendem e curam os aliados' },
  'faisca+vao': { nm: 'Relâmpago Mudo', d: 'um raio sem trovão: puxa e atordoa' },
  'brasa+fuligem': { nm: 'Fumaça', d: 'fogo fraco que enfraquece quase todo mundo' },
  'fuligem+geada': { nm: 'Geada Negra', d: 'gelo pesado e escuro' },
  'fuligem+seiva': { nm: 'Mofo', d: 'deu errado: todo mundo espirra' },
  'areia+brasa': { nm: 'Vidro', d: 'vidro afiado: corta e deixa lento' },
  'areia+geada': { nm: 'Granizo', d: 'pedradas de gelo: deixa lento duas vezes' },
  'areia+seiva': { nm: 'Espinheiro', d: 'espinhos que cortam e devolvem vida' },
  'areia+fuligem': { nm: 'Tempestade de Areia', d: 'areia nos olhos de todo mundo' },
  'brasa+sal': { nm: 'Salitre', d: 'pólvora de sal: fogo que racha a defesa' },
  'geada+sal': { nm: 'Salmoura', d: 'água do mar gelada: gela e racha a defesa' },
  'sal+seiva': { nm: 'Lágrima', d: 'sal de choro: cura e lava os maus estados' },
  'ambar+brasa': { nm: 'Lava Dourada', d: 'âmbar derretido: fogo e luz' },
  'ambar+geada': { nm: 'Cristal', d: 'cristal de âmbar gelado' },
  'ambar+seiva': { nm: 'Resina', d: 'resina que prende e devolve vida' },
  'ambar+fuligem': { nm: 'Fóssil', d: 'pedra de lembrança velha' },
  'ambar+areia': { nm: 'Vitral', d: 'vidro colorido de âmbar: corte e luz' },
  'ambar+vao': { nm: 'Bolso do Tempo', d: 'o alvo cai num bolso onde o tempo anda devagar' },
  'sombra+vao': { nm: 'Estrela Negra', d: 'um buraco negro no alvo: puxa os outros e enfraquece' },
  'brasa+polvora': { nm: 'Estouro', d: 'fogo que estoura duas vezes' },
  'sombra+vento': { nm: 'Breu', d: 'vento escuro que enfraquece' },
  'canto+ceu': { nm: 'Aurora', d: 'luz cantada: cura e limpa o grupo' },
  'canto+seiva': { nm: 'Cantiga', d: 'canção de ninar: bate pouco e cura bem' }
};
const chaveFus8 = (a, b) => [a, b].sort().join('+');
const SELOS_SAIDA8 = ['brasa+geada', 'geada+seiva', 'brasa+seiva', 'faisca+geada'];
function selos8() {
  const Gm = grim3();
  if (!Gm.selos8) { Gm.selos8 = {}; const H = (G.her2 && G.her2.magia && G.her2.magia.fus) || [];
    for (const k of H) if (FUS8[k]) Gm.selos8[k] = 1;
    for (const k of SELOS_SAIDA8) Gm.selos8[k] = 1;
    for (const p of Gm.paginas) if (p && p.e2 && p.e2 !== p.e1 && FUS8[chaveFus8(p.e1, p.e2)]) Gm.selos8[chaveFus8(p.e1, p.e2)] = 1; }
  return Gm.selos8;
}
function nomeFus8(p) { if (!p.e2) return ELX3[p.e1].nm; if (p.e2 === p.e1) return ELX3[p.e1].nm + ' dobrada'; const F = FUS8[chaveFus8(p.e1, p.e2)]; return F ? F.nm : ELX3[p.e1].nm + ' + ' + ELX3[p.e2].nm; }
// descrição da página (na luta também): agora com o nome da fusão
descPagina3 = function (p) {
  const F = FORMA3G[p.f], fu = p.e2 && p.e2 !== p.e1 ? FUS8[chaveFus8(p.e1, p.e2)] : null;
  return '"' + nomeFus8(p) + (fu ? ' (' + ELX3[p.e1].nm + ' + ' + ELX3[p.e2].nm + ')' : '') + ' em ' + F.nm + (p.m ? ' com ' + MARCA3G[p.m].nm : '') + ', ' + TAMG[p.t].nm + '". ' + (fu ? fu.d.charAt(0).toUpperCase() + fu.d.slice(1) + '. ' : '') + F.d + (p.m ? ' ' + MARCA3G[p.m].d : '') + (p.q ? ' Traço firme: +8%.' : '');
};

// ---------- a arte do círculo (o mesmo desenho da T2) ----------
const CPTS8 = {};
function circPts8(r) {
  if (CPTS8[r]) return CPTS8[r];
  const s = new Map(); let x = r, y = 0, e = 1 - r;
  while (x >= y) { for (const [a, b] of [[x, y], [y, x], [-y, x], [-x, y], [-x, -y], [-y, -x], [y, -x], [x, -y]]) s.set(a + ',' + b, [a, b]); y++; if (e < 0) e += 2 * y + 1; else { x--; e += 2 * (y - x) + 1; } }
  return CPTS8[r] = [...s.values()].map(([a, b]) => [a, b, (Math.atan2(a, -b) * 180 / Math.PI + 360) % 360]).sort((p, q) => p[2] - q[2]);
}
const rot8 = (p, k) => { let r = p; for (let i = 0; i < k; i++) { const n = r.length; r = r[0].split('').map((_, x) => r.map((row, y) => r[n - 1 - y][x]).join('')); } return r; };
function pat8(c, pat, cx, cy, col) { const h = pat.length, w = pat[0].length, x0 = Math.round(cx - (w - 1) / 2), y0 = Math.round(cy - (h - 1) / 2); c.fillStyle = col; pat.forEach((row, y) => [...row].forEach((ch, x) => { if (ch === '#') c.fillRect(x0 + x, y0 + y, 1, 1); })); }
const GLIFO8 = {};
// o: { ink, cor (sigilos coloridos), prog (0..1 do anel), guia (anel pontilhado) }
function glifo8(p, o = {}) {
  const prog = o.prog == null ? 1 : o.prog, key = JSON.stringify([p.e1, p.e2 || '', p.f, p.t || 'm', p.m || '', o.ink, !!o.cor, Math.round(prog * 60), !!o.guia]);
  if (GLIFO8[key]) return GLIFO8[key];
  const R = TAM8[p.t || 'm'], N = 2 * R + 7, cc = mk(N, N), c = cc.getContext('2d'), C = R + 3, ink = o.ink || '#2a1f48';
  const e1 = p.e1, e2 = p.e2, fus = e2 && e2 !== e1, dob = e2 && e2 === e1, corDe = e => o.cor ? (ELX3[e] ? ELX3[e].c : ink) : ink;
  const lim = prog * 360;
  for (const [a, b, ang] of circPts8(R)) { if (ang <= lim + 0.01) { c.fillStyle = ink; c.fillRect(C + a, C + b, 1, 1); } else if (o.guia && Math.round(ang / 6) % 2 === 0) { c.fillStyle = 'rgba(120,100,140,0.45)'; c.fillRect(C + a, C + b, 1, 1); } }
  for (const [a, b] of circPts8(R - 3).filter((_, i) => i % 2 === 0)) { c.fillStyle = ink; c.fillRect(C + a, C + b, 1, 1); }
  const rs = R - 8, S = SINAL8[p.f] || SINAL8.dardo;
  if (p.f === 'dardo' || p.f === 'ancora' || p.f === 'chave') { pat8(c, S, C, C - rs, ink); for (const sx of [-1, 1]) { c.fillStyle = ink; c.fillRect(Math.round(C + sx * rs * 0.7), Math.round(C - rs * 0.7), 1, 1); c.fillRect(Math.round(C + sx * rs * 0.75), Math.round(C + rs * 0.6), 1, 1); } }
  else [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(([dx, dy], k) => pat8(c, rot8(S, k), C + dx * rs, C + dy * rs, ink));
  if (p.m && MODSIG8[p.m]) for (const [dx, dy] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) pat8(c, MODSIG8[p.m], C + dx * rs * 0.72, C + dy * rs * 0.72, o.cor ? '#b07818' : ink);
  else for (const [dx, dy] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) { c.fillStyle = ink; c.fillRect(Math.round(C + dx * rs * 0.72), Math.round(C + dy * rs * 0.72), 1, 1); }
  if (fus) { pat8(c, SIG8[e1] || SIG8.brasa, C - 2, C - 1, corDe(e1)); pat8(c, SIG8[e2] || SIG8.brasa, C + 2, C + 1, corDe(e2)); }
  else { pat8(c, SIG8[e1] || SIG8.brasa, C, C, corDe(e1)); if (dob) for (const [a, b] of circPts8(6)) { c.fillStyle = corDe(e1); c.fillRect(C + a, C + b, 1, 1); } }
  return GLIFO8[key] = cc;
}
// a folha de papel com o círculo
function papel8(x, y, w, h) {
  bx.fillStyle = '#b8a07a'; bx.fillRect(x - 1, y - 1, w + 2, h + 2); bx.fillStyle = '#e8dcc0'; bx.fillRect(x, y, w, h);
  bx.fillStyle = '#d8c8a4'; for (let i = 6; i < h; i += 7) bx.fillRect(x, y + i, w, 1);
  bx.fillStyle = 'rgba(160,120,70,0.25)'; bx.fillRect(x, y, 3, h); bx.fillRect(x + w - 3, y, 3, h);
}
function glifoNoPapel8(p, cx, cy, maxS, o) { const g = glifo8(p, o), sc = Math.max(1, Math.floor(maxS / g.width * 2) / 2); bx.drawImage(g, Math.round(cx - g.width * sc / 2), Math.round(cy - g.height * sc / 2), Math.round(g.width * sc), Math.round(g.height * sc)); return sc; }

// ---------- tinta ----------
function tintaTotal8() { return Math.max(0, grim3().tinta || 0) + Math.max(0, (itens3().tinta || 0)); }
function gastaTinta8(n) { const Gm = grim3(); const a = Math.min(n, Math.max(0, Gm.tinta || 0)); Gm.tinta = (Gm.tinta || 0) - a; n -= a; if (n > 0) itens3().tinta = Math.max(0, (itens3().tinta || 0) - n); }
function custoTinta8(p) { return 1 + (p.e2 ? 1 : 0) + (p.m ? 1 : 0) + (p.t === 'g' ? 1 : 0); }
const igual8 = (a, b) => !!a && !!b && a.e1 === b.e1 && (a.e2 || '') === (b.e2 || '') && a.f === b.f && (a.m || '') === (b.m || '') && (a.t || 'm') === (b.t || 'm');

// opções do 2º sigilo
function opcoesE2_8(e1) {
  const Gm = grim3(), S = selos8();
  return [null, ...Gm.elems].map(k => {
    if (!k) return { k: null, nm: '(nenhum)', ok: true, d: 'Um sigilo só: feitiço puro, mais barato.' };
    if (k === e1) return { k, nm: ELX3[k].nm + ' (dobrar)', ok: true, d: 'O mesmo sigilo duas vezes, com anel de repetição: +35% de força, mais PM e +1 tinta.' };
    const kf = chaveFus8(e1, k), F = FUS8[kf];
    if (!F) return { k, nm: ELX3[k].nm + ' (não fecha)', ok: false, d: 'Os dois sigilos não se entrelaçam: essa fusão não existe.' };
    if (!S[kf]) return { k, nm: ELX3[k].nm + ' = ???', ok: false, d: 'Falta o SELO desta fusão. A Ofélia (no ônibus) ensina um selo por dia, junto com as tintas.' };
    return { k, nm: ELX3[k].nm + ' = ' + F.nm, ok: true, d: F.nm + ': ' + F.d + '. (+1 tinta)' };
  });
}

// ---------- a MESA DE ESCREVER ----------
function mesa8(i) {
  return new Promise(res => {
    const Gm = grim3(), atual = Gm.paginas[i], els = Gm.elems, forms = Gm.forms, mods = [null, ...Gm.mods], tams = ['p', 'm', 'g'];
    const st = { e1: Math.max(0, els.indexOf(atual ? atual.e1 : els[0])), e2: 0, f: Math.max(0, forms.indexOf(atual ? atual.f : 'dardo')), m: Math.max(0, mods.indexOf(atual ? atual.m || null : null)), t: tams.indexOf(atual ? atual.t || 'm' : 'm'), row: 0 };
    if (atual && atual.e2) st.e2 = Math.max(0, opcoesE2_8(els[st.e1]).findIndex(o => o.k === atual.e2));
    const ROWS = ['e1', 'e2', 'f', 'm', 't', 'ok'];
    const spec = () => { const o2 = opcoesE2_8(els[st.e1])[st.e2] || { k: null }, p = { e1: els[st.e1], f: forms[st.f], t: tams[st.t] }; if (o2.k) p.e2 = o2.k; if (mods[st.m]) p.m = mods[st.m]; return p; };
    const problema = () => { const o2 = opcoesE2_8(els[st.e1])[st.e2]; if (o2 && !o2.ok) return o2.d; if (igual8(spec(), atual)) return null; const c = custoTinta8(spec()); if (tintaTotal8() < c) return 'Falta tinta: precisa de ' + c + ', você tem ' + tintaTotal8() + '. Tinta de Superfície: Madame Pavio, Ofélia, mercado de Auren e alguns baús.'; return null; };
    let t = 0, aviso = 0, mud = 0;
    const w = { type: 'mesa8',
      update() { t++; if (aviso > 0) aviso--;
        const r = ROWS[st.row];
        if (navp('up')) { st.row = (st.row + ROWS.length - 1) % ROWS.length; sfx('move'); mud = t; }
        if (navp('down')) { st.row = (st.row + 1) % ROWS.length; sfx('move'); mud = t; }
        const muda = d => { if (r === 'e1') { st.e1 = (st.e1 + els.length + d) % els.length; st.e2 = 0; } if (r === 'e2') { const n = opcoesE2_8(els[st.e1]).length; st.e2 = (st.e2 + n + d) % n; }
          if (r === 'f') st.f = (st.f + forms.length + d) % forms.length; if (r === 'm') st.m = (st.m + mods.length + d) % mods.length; if (r === 't') st.t = (st.t + 3 + d) % 3; sfx('move'); mud = t; };
        if (r !== 'ok') { if (navp('left')) muda(-1); if (navp('right')) muda(1); }
        if (btnp('a')) { if (r !== 'ok') { muda(1); return; } const pb = problema(); if (pb) { sfx('cancel'); aviso = 90; return; }
          sfx('select'); closeWin(this); res(igual8(spec(), atual) ? 'igual' : spec()); }
        else if (btnp('b')) { sfx('cancel'); closeWin(this); res(null); } },
      draw() { try { this._d(); } catch (e) { console.error('mesa8', e); bx.globalAlpha = 1; } },
      _d() {
        dimTela7(); const { Wd, Hd, X, Y } = moldura7(), larga = Wd >= 330, p = spec(), o2 = opcoesE2_8(els[st.e1])[st.e2], pb = problema(), c = custoPagina3(p, null);
        bx.fillStyle = '#0e0a1a'; bx.fillRect(X + 2, Y + 2, Wd - 4, Hd - 4); box(X, Y, Wd, Hd);
        txtCabe7('Página ' + (i + 1) + ' · mesa de escrever', X + 8, Y + 6, Wd - 70, { col: UIC.line }); txt('Tinta ' + tintaTotal8(), X + Wd - 8, Y + 6, { align: 'right', col: '#c8b8e8' });
        // o papel com o círculo ao vivo (o anel vem no fim: aqui só a guia pontilhada)
        const PX = X + 8, PY = Y + 20, PW = larga ? 132 : Wd - 16, PH = larga ? 132 : 78;
        papel8(PX, PY, PW, PH); glifoNoPapel8(p, PX + PW / 2, PY + PH / 2 + (larga ? -6 : 0), (larga ? 110 : 74), { ink: '#2a1f48', cor: true, prog: 0, guia: true });
        if (larga && Math.floor(t / 40) % 2 === 0) txt('(o anel vem no fim)', PX + PW / 2, PY + PH - 13, { align: 'center', col: '#8a7a6a' });
        // as linhas
        const LX = larga ? X + 148 : X + 8, LW = larga ? Wd - 156 : Wd - 16, LY = larga ? Y + 22 : PY + PH + 5, LH = larga ? 15 : 12;
        const lab = { e1: ['Sigilo', ELX3[els[st.e1]].nm, ELX3[els[st.e1]].c], e2: ['2º sigilo', o2 ? o2.nm : '-', o2 && !o2.ok ? '#ff8a8a' : o2 && o2.k ? ELX3[o2.k].c : '#c8d4dc'],
          f: ['Sinais', FORMA3G[forms[st.f]].nm, '#c8d4dc'], m: ['Marca', mods[st.m] ? MARCA3G[mods[st.m]].nm : '(nenhuma)', mods[st.m] ? '#e8b860' : '#8a8099'], t: ['Tamanho', TAMG[tams[st.t]].nm, '#c8d4dc'],
          ok: [igual8(p, atual) ? 'Manter a página' : 'Traçar o anel', igual8(p, atual) ? '' : custoTinta8(p) + ' tinta', pb ? '#ff8a8a' : '#ffd060'] };
        ROWS.forEach((k, j) => { const y = LY + j * LH, on = j === st.row, [a, b, cor] = lab[k];
          if (on) { bx.fillStyle = UIC.sel; bx.fillRect(LX - 2, y - 2, LW + 4, LH - 1); bx.fillStyle = k === 'ok' ? '#ffd060' : UIC.line; bx.fillRect(LX - 2, y - 2, 2, LH - 1); }
          if (k === 'ok') { txtCabe7(a, LX + 4, y, LW - 50, { col: on ? '#ffffff' : cor }); if (b) txt(b, LX + LW - 2, y, { align: 'right', col: pb ? '#ff8a8a' : '#c8b8e8' }); return; }
          const aw = 58; txt(a, LX + 4, y, { col: on ? '#ffffff' : '#9aa8b4' }); const vv = cabe7(b, LW - aw - 16), vw = lineW(rich(vv));
          txt(vv, LX + LW - 4 - vw, y, { col: cor }); if (on) { txt('<', LX + LW - 12 - vw, y, { col: UIC.line }); } });
        // nome e descrição
        const DY = larga ? Y + 160 : LY + ROWS.length * LH + 3, DW = Wd - 16, fim = Y + Hd - 6;
        bx.fillStyle = 'rgba(143,227,216,0.25)'; bx.fillRect(X + 6, DY - 3, Wd - 12, 1);
        const nomeP = o2 && !o2.ok ? '???' : nomePagina3(p);
        txtCabe7('{y}' + nomeP + '{/} · ' + (o2 && !o2.ok ? '???' : nomeFus8(p)) + ' · ' + c.ac + 'AÇ ' + c.pm + 'PM', X + 8, DY, DW);
        const r = ROWS[st.row], dsc = { e1: descElem3(els[st.e1]), e2: o2 ? o2.d : '', f: FORMA3G[forms[st.f]].nm + ': ' + FORMA3G[forms[st.f]].d, m: mods[st.m] ? MARCA3G[mods[st.m]].nm + ': ' + MARCA3G[mods[st.m]].d + ' (+1 tinta)' : 'Sem marca: nada nas diagonais do círculo.',
          t: ['Pequeno: -20% de força, 30% mais barato, 1 ação a menos; área menor.', 'Médio: o padrão.', 'Grande: +25% de força, 40% mais caro, 1 ação a mais; área maior. (+1 tinta)'][st.t],
          ok: pb || (igual8(p, atual) ? 'A página fica como está (não gasta tinta).' : 'Gire o direcional em volta do círculo para fechar o anel. Traço firme: +8% de força.') }[r];
        const nL = Math.max(1, Math.floor((fim - DY - 12) / 10));
        txtLinhas7(dsc, X + 8, DY + 12, DW, nL, { col: r === 'ok' && pb ? '#ffb0b0' : aviso > 0 && pb ? '#ffb0b0' : '#c8d4dc', lh: 10 });
      } };
    openWin(w);
  });
}

// ---------- TRAÇAR O ANEL (o minijogo da T2): gire o direcional em volta do círculo ----------
function angInput8() {
  if (typeof JOYANG !== 'undefined' && JOYANG != null) return JOYANG;
  const dx = (KEYS.right ? 1 : 0) - (KEYS.left ? 1 : 0), dy = (KEYS.down ? 1 : 0) - (KEYS.up ? 1 : 0);
  return dx || dy ? Math.atan2(dy, dx) * 180 / Math.PI : null;
}
function tracar8(p) {
  return new Promise(res => {
    const col = ELX3[p.e1].c;
    const w = { type: 'tracar8', t: 0, prog: 0, ultimo: null, parado: 0, tremido: false, borrao: 0, auto: false, fim: 0, sent: null, acc: 0,
      update() { this.t++;
        if (this.fim) { if (++this.fim > 50) { closeWin(this); res({ firme: !this.tremido && !this.auto }); } return; }
        if (btnp('a')) { this.auto = true; sfx('select'); }
        if (btnp('b')) { sfx('cancel'); closeWin(this); res(null); return; }
        if (this.auto) this.prog = Math.min(360, this.prog + 6);
        else { const a = angInput8();
          if (a == null) { if (this.prog > 0) this.parado++; this.ultimo = null; }
          else { const ang = (a + 90 + 360) % 360;
            if (this.ultimo == null) this.ultimo = ang;
            else { let d = ang - this.ultimo; if (d > 180) d -= 360; if (d < -180) d += 360;
              if (this.sent == null) { this.acc += d; if (Math.abs(this.acc) > 6) { this.sent = this.acc > 0 ? 1 : -1; d = Math.abs(this.acc); this.acc = 0; } else { this.ultimo = ang; return; } }
              else d *= this.sent;
              if (d > 0.5) { this.prog = Math.min(360, this.prog + Math.min(d, 60)); this.parado = 0; if (this.t % 4 === 0) sfx('move'); }
              else if (d < -40) { this.prog = 0; this.sent = null; this.acc = 0; this.tremido = true; this.borrao = 30; sfx('cancel'); }
              else this.parado++;
              this.ultimo = ang; } }
          if (this.parado > 40 && this.prog > 0) this.tremido = true; }
        if (this.borrao > 0) this.borrao--;
        if (this.prog >= 360) { this.fim = 1; sfx('rune'); if (typeof sfx7 === 'function') sfx7('circulo'); } },
      draw() { try { this._d(); } catch (e) { console.error('tracar8', e); bx.globalAlpha = 1; } },
      _d() {
        dimTela7(); const { Wd, Hd, X, Y } = moldura7();
        bx.fillStyle = '#0e0a1a'; bx.fillRect(X + 2, Y + 2, Wd - 4, Hd - 4); box(X, Y, Wd, Hd, { edge: col });
        const msg = this.fim ? (this.auto ? 'Anel fechado.' : this.tremido ? 'Anel fechado (traço tremido).' : 'TRAÇO FIRME! +8%') : 'Feche o anel';
        txt(msg, X + Wd / 2, Y + 6, { align: 'center', col: this.fim && !this.tremido && !this.auto ? '#ffd060' : UIC.line });
        const PW = Math.min(Wd - 24, 176), PH = 150, PX = X + Math.round((Wd - PW) / 2), PY = Y + 20; papel8(PX, PY, PW, PH);
        const cx = PX + PW / 2, cy = PY + PH / 2, R = TAM8[p.t || 'm'], g = glifo8(p, { ink: '#2a1f48', cor: true, prog: this.prog / 360, guia: true }), sc = R > 19 ? 2.5 : 3;
        bx.drawImage(g, Math.round(cx - g.width * sc / 2), Math.round(cy - g.height * sc / 2), Math.round(g.width * sc), Math.round(g.height * sc));
        const ang = this.prog * Math.PI / 180, px = cx + Math.sin(ang) * R * sc, py = cy - Math.cos(ang) * R * sc;
        if (!this.fim) { const XX = Math.round(px), YY = Math.round(py); bx.fillStyle = '#ffffff'; bx.fillRect(XX - 2, YY - 2, 5, 5); bx.fillStyle = '#2a1f48'; bx.fillRect(XX - 1, YY - 1, 3, 3);
          for (let d = 2; d < 14; d++) { bx.fillStyle = d < 4 ? '#c8a040' : d % 3 ? '#f4ecd8' : '#d0c4a8'; bx.fillRect(XX + d, YY - d, 2, 2); } }
        if (this.borrao > 0) { bx.globalAlpha = this.borrao / 30; bx.fillStyle = '#2a1f48'; for (let k = 0; k < 9; k++) bx.fillRect(Math.round(px + Math.sin(k * 2.3) * 7), Math.round(py + Math.cos(k * 1.7) * 7), 3, 2); bx.globalAlpha = 1; txt('Borrou! Recomece.', cx, PY + PH - 12, { align: 'center', col: '#a03030' }); }
        if (this.fim) { const k = this.fim / 50; bx.save(); bx.globalCompositeOperation = 'lighter'; for (let q = 0; q < 3; q++) { bx.globalAlpha = Math.max(0, 0.6 - k * 0.6); bx.strokeStyle = col; bx.lineWidth = 2; bx.beginPath(); bx.arc(cx, cy, R * sc + this.fim * 0.9 + q * 5, 0, 7); bx.stroke(); } bx.restore(); bx.globalAlpha = 1; }
        const TY = PY + PH + 6;
        if (!this.fim) { txtLinhas7('Gire o direcional em círculos, sem voltar e sem parar.', X + 10, TY, Wd - 20, 2, { col: '#d8d0e0', lh: 10 }); txtCabe7('{c}A{/}: traçar devagar (sem bônus)   {c}B{/}: desistir', X + 10, TY + 24, Wd - 20, { col: '#9aa8b4' }); }
        else txtCabe7('{y}' + nomePagina3(p) + '{/} · ' + nomeFus8(p), X + 10, TY + 4, Wd - 20);
      } };
    openWin(w);
  });
}
let MSG8 = null;
async function escrever8(i) {
  for (;;) {
    const p = await mesa8(i); if (!p) return false; if (p === 'igual') return true;
    const r = await tracar8(p); if (!r) continue;
    const Gm = grim3(); gastaTinta8(custoTinta8(p)); if (r.firme) p.q = true;
    if (i < Gm.paginas.length) Gm.paginas[i] = p; else Gm.paginas.push(p);
    sfx('rune'); try { salvar3(); } catch (e) { }
    MSG8 = { s: 'A tinta seca em azul e some no papel. Página ' + (i + 1) + ': {y}' + nomePagina3(p) + '{/} (' + nomeFus8(p) + ')' + (r.firme ? ', traço firme (+8%)' : '') + '. Tinta: ' + tintaTotal8() + '.', t: 0 };
    return true;
  }
}

// ---------- a TELA do Grimório (menu do vale) ----------
function telaGrimorio8() {
  return new Promise(res => {
    MSG8 = null; const Gm = grim3(); selos8(); let sel = 0, t = 0, mud = 0, ocupado = false;
    const itens = () => { const L = []; for (let k = 0; k < Gm.max; k++) L.push({ k: 'pag', i: k, p: Gm.paginas[k] || null }); L.push({ k: 'selos' }); L.push({ k: 'sair' }); return L; };
    const w = { type: 'grim8',
      update() { t++; if (ocupado) return; const L = itens();
        if (navp('up')) { sel = (sel + L.length - 1) % L.length; sfx('move'); mud = t; MSG8 = null; }
        if (navp('down')) { sel = (sel + 1) % L.length; sfx('move'); mud = t; MSG8 = null; }
        if (btnp('b') || btnp('menu')) { sfx('cancel'); closeWin(this); res(); return; }
        if (btnp('a')) { const it = L[sel]; sfx('select');
          if (it.k === 'sair') { closeWin(this); res(); return; }
          ocupado = true; (async () => {
            if (it.k === 'selos') await verSelos8();
            else if (it.p) { const ops = [{ k: 'r', label: 'Reescrever', d: 'Abre a mesa de escrever com esta página.' }, { k: 'a', label: 'Apagar', disabled: Gm.paginas.length <= 1, d: Gm.paginas.length <= 1 ? 'O Grimório precisa de pelo menos uma página.' : 'Raspa a página (não devolve a tinta).' }];
              const j = await list({ x: -OXW() + Math.max(6, (W - 150) / 2), y: 80, w: 150, title: nomePagina3(it.p), items: ops, desc: n => ops[n].d, descY: 196 });
              if (j === 0) await escrever8(it.i); if (j === 1 && Gm.paginas.length > 1) { Gm.paginas.splice(it.i, 1); sfx('cancel'); try { salvar3(); } catch (e) { } } }
            else await escrever8(Gm.paginas.length);
            ocupado = false; mud = t; })(); } },
      draw() { try { this._d(); } catch (e) { console.error('grim8', e); bx.globalAlpha = 1; } },
      _d() {
        dimTela7(); const { Wd, Hd, X, Y } = moldura7(), larga = Wd >= 330, L = itens(); if (sel >= L.length) sel = L.length - 1; const it = L[sel];
        bx.fillStyle = '#0e0a1a'; bx.fillRect(X + 2, Y + 2, Wd - 4, Hd - 4); box(X, Y, Wd, Hd);
        txt('Grimório', X + 8, Y + 6, { col: UIC.line }); txt('Tinta ' + tintaTotal8(), X + Wd - 8, Y + 6, { align: 'right', col: '#c8b8e8' });
        const PX = X + 8, PY = Y + 20, PW = larga ? 132 : Wd - 16, PH = larga ? 132 : 70; papel8(PX, PY, PW, PH);
        const p = it && it.p;
        if (p) { const k01 = Math.min(1, (t - mud) / 24); glifoNoPapel8(p, PX + PW / 2, PY + PH / 2, larga ? 110 : 66, { ink: '#2a1f48', cor: true, prog: k01 });
          if (larga) txtCabe7(nomeFus8(p), PX + PW / 2 - Math.min(PW - 8, lineW(rich(cabe7(nomeFus8(p), PW - 8)))) / 2, PY + PH - 12, PW - 8, { col: '#6a5a4a' }); }
        else { const s = it && it.k === 'pag' ? '(página em branco)' : it && it.k === 'selos' ? 'Selos de fusão' : ''; if (s) txt(s, PX + PW / 2, PY + PH / 2 - 4, { align: 'center', col: '#8a7a6a' }); }
        const LX = larga ? X + 148 : X + 8, LW = larga ? Wd - 156 : Wd - 16, LY = larga ? Y + 22 : PY + PH + 5, LH = larga ? 16 : 12;
        const S = selos8(), nS = Object.keys(FUS8).filter(k => S[k]).length;
        L.forEach((q, j) => { const y = LY + j * LH, on = j === sel;
          if (on) { bx.fillStyle = UIC.sel; bx.fillRect(LX - 2, y - 2, LW + 4, LH - 2); bx.fillStyle = UIC.line; bx.fillRect(LX - 2, y - 2, 2, LH - 2); }
          if (q.k === 'pag') { if (q.p) { const c = custoPagina3(q.p, null), dir = c.ac + 'AÇ ' + c.pm + 'PM', dw = lineW(rich(dir)); bx.fillStyle = ELX3[q.p.e1].c; bx.fillRect(LX + 3, y + 2, 3, 6); if (q.p.e2) { bx.fillStyle = ELX3[q.p.e2].c; bx.fillRect(LX + 6, y + 2, 2, 6); }
              txtCabe7((q.i + 1) + '. ' + nomePagina3(q.p), LX + 11, y, LW - dw - 18, { col: on ? '#ffffff' : '#c8d4dc' }); txt(dir, LX + LW - 2, y, { align: 'right', col: '#8a8099' }); }
            else txtCabe7((q.i + 1) + '. (página em branco)', LX + 11, y, LW - 14, { col: '#6a6078' }); }
          else if (q.k === 'selos') txtCabe7('Selos de fusão (' + nS + '/' + Object.keys(FUS8).length + ')', LX + 4, y, LW - 8, { col: on ? '#ffffff' : '#e8c860' });
          else txt('Fechar', LX + 4, y, { col: on ? '#ffffff' : '#9aa8b4' }); });
        const DY = larga ? Y + 160 : LY + L.length * LH + 3, fim = Y + Hd - 6, DW = Wd - 16;
        bx.fillStyle = 'rgba(143,227,216,0.25)'; bx.fillRect(X + 6, DY - 3, Wd - 12, 1);
        const d = !it ? '' : it.k === 'pag' ? (it.p ? descPagina3(it.p) : 'Trace um círculo novo nesta página (1 a 4 tintas).') : it.k === 'selos' ? 'As fusões que o baú sabe traçar, com o nome de cada uma. As que faltam: a Ofélia ensina uma por dia.' : 'Voltar. Na luta, o Grimório só lança as páginas escritas aqui.';
        if (ocupado) return;
        if (MSG8 && MSG8.t++ < 300) { txtLinhas7(MSG8.s, X + 8, DY, DW, Math.max(1, Math.floor((fim - DY) / 10)), { col: '#ffe8a0', lh: 10 }); return; }
        txtPaginas7(d, X + 8, DY, DW, Math.max(1, Math.floor((fim - DY) / 10)), t, { lh: 10 });
      } };
    openWin(w);
  });
}
async function verSelos8() {
  const S = selos8(), Gm = grim3(), ks = Object.keys(FUS8).sort((a, b) => (S[b] ? 1 : 0) - (S[a] ? 1 : 0));
  const its = ks.map(k => { const [a, b] = k.split('+'), sabe = S[k], tem = Gm.elems.includes(a) && Gm.elems.includes(b);
    return { label: sabe ? ELX3[a].nm + ' + ' + ELX3[b].nm : '??? + ???', right: sabe ? FUS8[k].nm : '', col: sabe ? (tem ? '#ffd060' : '#a89060') : '#6a6078', d: sabe ? FUS8[k].nm + ': ' + FUS8[k].d + '.' + (tem ? '' : ' (Falta um dos sigilos no Grimório.)') : 'Selo desconhecido.' }; });
  await list({ x: -OXW() + Math.max(4, (W - 232) / 2), y: 8, w: 232, maxVis: 12, title: 'Selos de fusão', items: its, desc: j => its[j].d, descY: 184 });
}

// ---------- no menu do vale (depois de Mapa e Missões) ----------
SEDE_EXTRA3.splice(2, 0, { k: 'grim8', label: 'Grimório', d: 'Escrever as páginas de magia: sigilo, sinais, marca e tamanho, e traçar o anel. Na luta só se lança.', run: telaGrimorio8 });

// ---------- a Ofélia ensina um selo por dia, junto com as tintas ----------
if (typeof SERV5 !== 'undefined' && SERV5.ofelia) { const _of8 = SERV5.ofelia; SERV5.ofelia = async function () {
  const antes = G.flags.seloDia5; await _of8.apply(this, arguments);
  if (G.flags.seloDia5 === antes || G.flags.seloDia5 == null) return;
  const S = selos8(), Gm = grim3(), novos = Object.keys(FUS8).filter(k => !S[k] && k.split('+').every(e => Gm.elems.includes(e)));
  if (!novos.length) return; const k = novos[Math.floor(Math.random() * novos.length)], [a, b] = k.split('+'); S[k] = 1; sfx('rune');
  await say('* No canto da folha, a Ofélia desenha mais uma coisa: dois sigilos entrelaçados. {y}Selo de fusão: ' + ELX3[a].nm + ' + ' + ELX3[b].nm + ' = ' + FUS8[k].nm + '.{/} Já dá para traçar no Grimório.');
}; }

// ---------- na LUTA: o Grimório só lança; o círculo da página aparece sendo traçado sobre o baú ----------
{ const _mg8 = menuGrimorio3; menuGrimorio3 = async function (u) {
  const _l = list; list = function (o) { if (o && o.title === 'Grimório' && Array.isArray(o.items)) { const n = o.items.findIndex(q => q.k === 'nova'); if (n >= 0) o.items.splice(n, 1); } return _l.apply(this, arguments); };
  try { return await _mg8.apply(this, arguments); } finally { list = _l; }
}; }
if (typeof fxCirculo7 === 'function') { const _fc8 = fxCirculo7; fxCirculo7 = async function (u, p, eco) {
  try { const x = cxu(u), y = cyu(u) - 34, cor = ELX3[p.e1].c;
    fx7({ max: 64, d: f => { const pr = Math.min(1, f.t / 22), a = f.t > 48 ? Math.max(0, 1 - (f.t - 48) / 16) : 1, g = glifo8(p, { ink: cor, cor: true, prog: pr });
      bx.save(); bx.globalAlpha = a * 0.95; bx.drawImage(g, Math.round(x - g.width / 2), Math.round(y - g.height / 2 - f.t * 0.15)); bx.globalCompositeOperation = 'lighter'; bx.globalAlpha = a * 0.35; bx.drawImage(g, Math.round(x - g.width / 2), Math.round(y - g.height / 2 - f.t * 0.15)); bx.restore();
      if (pr < 1) { const R = TAM8[p.t || 'm'], an = pr * 6.283; P7({ x: x + Math.sin(an) * R, y: y - Math.cos(an) * R - f.t * 0.15, life: 14, s: 2, c: ['#ffffff', cor], glow: true, encolhe: true }); } } });
  } catch (e) { }
  return _fc8.apply(this, arguments);
}; }
