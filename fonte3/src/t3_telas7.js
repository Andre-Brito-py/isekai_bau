// ================= TELAS DO GRUPO E DAS CRIATURAS (estilo T2) + VIVEIRO DA VILA + O VÃO DE DENTRO =================
// Pedidos do usuário:
//  1) "a visão do grupo em relação a equipamentos: quero igual à T2, sprites dos personagens, os menus, você abria os
//     equipamentos para equipar neles. Era muito bonito." -> telaEquip3 vira a tela da T2: abas com rosto, o personagem
//     ANIMADO num pedestal com anel girando, os 5 encaixes com ÍCONE, a lista de peças por cima, atributos com barras e
//     PRÉVIA (+verde/-vermelho) do que muda, e a descrição embaixo. < > troca de personagem, A abre, B volta.
//  2) "a formação dos monstros: ver a imagem dos monstros animados se mexendo e ver informações sobre eles" -> o
//     Inventário vivo vira a mesma linguagem: cartões com o bichinho animado, o escolhido grande no pedestal, ficha
//     (papel, nível e barra de lutas, humor em corações, PV/ATQ/MAG/DEF/VEL/passos como entra na luta, golpes).
//  3) "o baú entrar dentro do próprio Vão onde os monstros ficam guardados para interagir com eles; vantagens para o
//     baú; progressivo" -> O VÃO DE DENTRO: uma ilha no escuro do Vão, com letras flutuando, onde as criaturas que o baú
//     carrega andam soltas. Uma vez por dia cada uma aceita BRINCAR (humor), TREINAR (+1 luta de experiência) ou CUIDAR
//     (tira o ferido e as quedas). Cada visita dá LAÇO. O laço sobe de nível (5) e a ilha cresce junto (grama e flores,
//     um ninho, uma árvore, um lago com vaga-lumes, o coração de âmbar):
//       1 CONHECIDO  criaturas soltas +10% PV e ATQ        2 MORADA   +1 passo para elas
//       3 NINHO      +1 criatura em campo ao mesmo tempo   4 JARDIM   com criatura sua em campo o baú leva 10% menos dano;
//                                                                     o Viveiro ganha +4 vagas
//       5 CORAÇÃO DO VÃO: entram com GRITO e o baú cura 5% a cada criatura solta
//  4) "só pode levar no máximo 4 monstros; os outros devem ficar em um local da vila (o baú não descarta), com espaço
//     máximo, como a box do Pokémon" -> o baú carrega 4 (fixo). O VIVEIRO DA VILA (cercado com galpão, ao norte, perto do
//     varal) guarda o resto: 8 vagas, +4 com a Casa do Baú, +4 no Laço 4. Capturar com 4 no baú manda o novo direto para
//     o Viveiro (se houver vaga). No Viveiro: LEVAR (troca se o baú estiver cheio), GUARDAR, e as mesmas fichas. Os bichos
//     guardados aparecem andando dentro do cercado no mapa.

// ---------- utilidades ----------
const MOD_ST7 = { atk: 'atkF', mag: 'atkM', def: 'defF', mdef: 'defM', mhp: 'mhp', mmp: 'mmp', spd: 'vel' };
const ST7 = [['mhp', 'PV', '#9be58a'], ['mmp', 'PM', '#6ab8ff'], ['atkF', 'ATQ', '#ff9a50'], ['atkM', 'MAG', '#d0a8ff'], ['defF', 'DEF', '#8fb0ff'], ['defM', 'RES', '#8fe3d8'], ['vel', 'VEL', '#ffe066']];
const dimTela7 = () => { TQ.length = 0; if (UITQ0 > 0) UITQ0 = 0;   /* v53: a tela cheia apaga o texto de trás; o texto dela não é "de trás" */ const O = OXW(); bx.globalAlpha = 0.86; bx.fillStyle = '#05030a'; bx.fillRect(-O - 2, -2, W + 4, 244); bx.globalAlpha = 1; };
function pedestal7(cx, cy, cor, t) {
  bx.globalAlpha = 0.32; bx.fillStyle = cor; bx.beginPath(); bx.ellipse(cx, cy, 36, 9, 0, 0, Math.PI * 2); bx.fill(); bx.globalAlpha = 1;
  for (let a = 0; a < 14; a++) { const g = a / 14 * Math.PI * 2 + t * 0.012; bx.fillStyle = a % 3 ? 'rgba(143,227,216,0.6)' : cor; bx.fillRect(Math.round(cx + Math.cos(g) * 32), Math.round(cy + Math.sin(g) * 8), 2, 1); }
}
function desenhaCabe7(img, cx, cy, maxW, maxH, t, esc0 = 2) {
  if (!img) return; const esc = Math.min(esc0, maxH / img.height, maxW / img.width), w = Math.round(img.width * esc), h = Math.round(img.height * esc), bob = Math.round(Math.sin(t * 0.06) * 1.5);
  bx.drawImage(img, Math.round(cx - w / 2), Math.round(cy - h + 2 + bob), w, h);
}
function barraSt7(x, y, w, v, pv, mx, cor) {
  bx.fillStyle = 'rgba(143,227,216,0.14)'; bx.fillRect(x, y, w, 4);
  const a = Math.round(w * Math.min(1, Math.max(0, v) / mx)), b = Math.round(w * Math.min(1, Math.max(0, pv) / mx));
  bx.fillStyle = cor; bx.fillRect(x, y, Math.min(a, b), 4);
  if (a !== b) { bx.fillStyle = b > a ? '#9be58a' : '#ff6b6b'; bx.fillRect(x + Math.min(a, b), y, Math.max(1, Math.abs(b - a)), 4); }
}

// ---------- 1) EQUIPAMENTO (estilo T2) ----------
function sprMembro7(id, t) {
  const u = { id, dir: [1, 0], andando: false, st: {}, lado: 'p', humano: G.humano3, x: 0, y: 0, anim: { dx: 0, dy: 0 } };
  try {
    if (id === 'bau') return G.humano3 && typeof sprHumano3 === 'function' ? sprHumano3(t, '', u) : sprBau3(t, '', u);
    if (id === 'lume') return sprLume3(t, '', u); if (id === 'tiago') return sprTiago3(t); if (id === 'rita') return sprRita3(t);
  } catch (e) { } return null;
}
const unidFake7 = id => ({ id, dir: [1, 0], st: {}, lado: 'p', humano: G.humano3, anim: { dx: 0, dy: 0 }, spr: (t) => sprMembro7(id, t) });
function statsEq7(m, troca) {   // atributos do membro com o equipamento (troca = {s, k} para a prévia)
  const r = {}; for (const [s] of ST7) r[s] = m[s] || 0;
  const E = Object.assign({}, equipDe3(m.id)); if (troca) { if (troca.k) E[troca.s] = troca.k; else delete E[troca.s]; }
  for (const k of Object.values(E)) { const it = EQ3[k]; if (!it) continue; for (const [a, v] of Object.entries(it.mod || {})) if (MOD_ST7[a]) r[MOD_ST7[a]] += v; }
  return r;
}
// ícones das peças (da T2, lidos pelo nome e pelo encaixe; a cor mostra a força da peça)
const ICO7 = {}, COR_T7 = [['#8a6a4a', '#b8946a', '#5a4030'], ['#8a7a6a', '#b8a890', '#5a4a3a'], ['#a8b0c0', '#e0e8f0', '#6a7080'], ['#c88a40', '#f0c070', '#7a5020'], ['#e8b830', '#fff0a0', '#8a6010']];
function tierEq7(it) { const s = Object.values(it.mod || {}).reduce((a, v) => a + Math.abs(v) * (Math.abs(v) > 15 ? 0.3 : 1), 0) + (it.fx || []).length * 6; return s < 6 ? 0 : s < 10 ? 1 : s < 16 ? 2 : s < 24 ? 3 : 4; }
function tipoEq7(it) {
  const n = it.nm;
  if (it.slot === 'arma') return /Mand|Dente|Boca/.test(n) ? 'mandibula' : /Tranca|Chave/.test(n) ? 'tranca' : /Lança|Lanca/.test(n) ? 'lanca' : /Microfone/.test(n) ? 'microfone' : /Lira|Diapas/.test(n) ? 'lira' : /Lâmina|Espada|Faca|Machado/.test(n) ? 'lamina' : 'varinha';
  if (it.slot === 'roupa') return /Manta|Capa|Manto/.test(n) ? 'capa' : /Escudo/.test(n) ? 'escudo' : /Luva/.test(n) ? 'luva' : /Avental/.test(n) ? 'avental' : 'roupa';
  if (it.slot === 'cabeca') return /Elmo/.test(n) ? 'elmo' : /Chapéu/.test(n) ? 'chapeu' : /Véu/.test(n) ? 'veu' : /Luneta|Monóculo/.test(n) ? 'luneta' : /Pena/.test(n) ? 'pena' : 'tiara';
  return /Anel/.test(n) ? 'anel' : /Rel[óo]gio/.test(n) ? 'relogio' : /Lanterna/.test(n) ? 'lanterna' : /Sin/.test(n) ? 'sino' : /Flor/.test(n) ? 'flor' : /Coleira/.test(n) ? 'coleira' : /Monóculo/.test(n) ? 'luneta' : 'pingente';
}
function iconeEq7(k) {
  const it = EQ3[k]; if (!it) return null; if (ICO7[k]) return ICO7[k];
  const [M, L, D] = COR_T7[tierEq7(it)], P = new Pix(16, 16), gem = (it.fx || []).length ? '#ff7aa8' : '#b080ff', R = (x, y, w, h, c) => P.rect(x, y, w, h, c);
  switch (tipoEq7(it)) {
    case 'lanca': for (let i = 0; i < 12; i++) P.p(2 + i, 13 - i, i % 2 ? '#7a5030' : '#9a6a40'); R(12, 1, 3, 3, L); P.p(14, 0, L); P.p(15, 1, M); R(11, 3, 2, 2, M); break;
    case 'lamina': for (let i = 0; i < 9; i++) { P.p(5 + i, 10 - i, L); P.p(6 + i, 10 - i, M); } R(3, 10, 5, 2, D); R(2, 12, 3, 3, '#6a4a30'); break;
    case 'varinha': for (let i = 0; i < 10; i++) P.p(3 + i, 13 - i, '#6a4a30'); R(11, 1, 4, 4, L); P.p(13, 3, '#ffffff'); P.p(12, 0, gem); P.p(15, 3, gem); break;
    case 'lira': R(4, 3, 2, 10, M); R(10, 3, 2, 10, M); R(4, 12, 8, 2, L); R(5, 2, 6, 1, L); for (let x = 6; x < 10; x++) R(x, 4, 1, 8, '#e8e8f0'); break;
    case 'microfone': R(6, 1, 5, 6, '#9a9aaa'); R(7, 2, 3, 4, '#c8c8d8'); R(8, 7, 1, 7, '#5a5a6a'); R(6, 14, 5, 1, '#5a5a6a'); break;
    case 'tranca': R(4, 7, 9, 8, M); R(5, 8, 7, 6, L); R(5, 3, 2, 5, D); R(10, 3, 2, 5, D); R(6, 2, 5, 2, D); R(8, 10, 1, 3, '#1a1020'); P.p(8, 9, '#1a1020'); break;
    case 'mandibula': for (let x = 2; x < 14; x++) { R(x, 9, 1, 4, M); if (x % 2) P.p(x, 8, '#f0f0e0'); } R(2, 12, 12, 2, D); for (let x = 3; x < 13; x += 2) P.p(x, 7, '#f0f0e0'); break;
    case 'capa': R(4, 2, 8, 2, D); for (let y = 4; y < 15; y++) R(7 - Math.floor(y / 3), y, 2 + Math.floor(y / 3) * 2, 1, y % 4 ? M : L); break;
    case 'escudo': R(3, 2, 10, 8, M); R(4, 3, 8, 6, L); for (let y = 10; y < 14; y++) R(3 + (y - 9), y, 10 - (y - 9) * 2, 1, M); R(7, 4, 2, 7, D); break;
    case 'luva': R(4, 6, 8, 8, '#8a6a4a'); for (let x = 4; x < 12; x += 2) R(x, 3, 2, 4, '#9a7a5a'); R(3, 12, 10, 2, D); break;
    case 'avental': R(5, 2, 6, 3, '#f2ecdc'); R(3, 5, 10, 10, '#f2ecdc'); R(6, 8, 4, 3, '#d8d0c0'); break;
    case 'roupa': R(3, 3, 10, 3, M); R(1, 4, 3, 6, M); R(12, 4, 3, 6, M); R(4, 6, 8, 9, M); R(5, 6, 6, 9, L); R(7, 3, 2, 3, D); P.p(8, 9, gem); break;
    case 'elmo': R(3, 4, 10, 8, M); R(4, 3, 8, 2, L); R(4, 5, 3, 6, L); R(5, 8, 6, 2, '#1a1020'); R(7, 1, 2, 3, D); break;
    case 'chapeu': R(1, 10, 14, 2, '#c8a050'); R(4, 4, 8, 7, '#d8b060'); R(4, 8, 8, 1, '#8a3a2a'); break;
    case 'tiara': for (let x = 2; x < 14; x++) P.p(x, 10 - Math.round(Math.sin((x - 2) / 11 * Math.PI) * 3), L); R(7, 3, 2, 3, gem); P.p(4, 7, gem); P.p(11, 7, gem); break;
    case 'veu': for (let y = 3; y < 14; y++) R(8 - Math.floor(y / 2), y, Math.floor(y / 2) * 2, 1, y % 3 ? '#6a6ab8' : '#8a8ad8'); P.p(6, 6, '#ffffff'); P.p(10, 9, '#ffffff'); break;
    case 'luneta': R(2, 7, 9, 4, M); R(10, 6, 4, 6, L); R(3, 8, 7, 1, L); P.p(13, 8, '#8fe3ff'); break;
    case 'pena': for (let i = 0; i < 11; i++) { P.p(3 + i, 13 - i, D); if (i > 2) { P.p(4 + i, 13 - i, '#e8f0ff'); P.p(3 + i, 12 - i, '#c8d8f0'); } } break;
    case 'anel': for (let a = 0; a < 16; a++) P.p(Math.round(8 + Math.cos(a / 16 * Math.PI * 2) * 4), Math.round(10 + Math.sin(a / 16 * Math.PI * 2) * 4), M); R(6, 3, 4, 4, gem); break;
    case 'relogio': for (let a = 0; a < 16; a++) P.p(Math.round(8 + Math.cos(a / 16 * Math.PI * 2) * 5), Math.round(9 + Math.sin(a / 16 * Math.PI * 2) * 5), M); R(5, 6, 7, 7, '#f2ecdc'); R(8, 7, 1, 3, '#1a1020'); R(8, 9, 3, 1, '#1a1020'); R(7, 2, 3, 2, D); break;
    case 'lanterna': R(5, 4, 6, 9, '#3a3a4a'); R(6, 5, 4, 7, '#ffd060'); R(7, 2, 2, 2, '#5a5a6a'); break;
    case 'sino': R(5, 4, 6, 7, L); R(4, 10, 8, 2, M); P.p(8, 12, D); P.p(8, 13, D); R(7, 2, 2, 2, M); break;
    case 'flor': for (const [a, b] of [[8, 4], [5, 7], [11, 7], [6, 10], [10, 10]]) R(a - 1, b - 1, 3, 3, '#ff9ac0'); R(7, 6, 3, 3, '#ffe060'); R(8, 11, 1, 4, '#4a8a3a'); break;
    case 'coleira': for (let a = 0; a < 18; a++) P.p(Math.round(8 + Math.cos(a / 18 * Math.PI * 2) * 6), Math.round(8 + Math.sin(a / 18 * Math.PI * 2) * 4), '#8a3a2a'); R(7, 11, 3, 3, L); break;
    default: for (let x = 3; x < 13; x++) P.p(x, Math.round(2 + Math.abs(x - 7.5) * 0.4), D); R(5, 6, 6, 7, M); R(6, 7, 4, 5, gem); P.p(7, 8, '#ffffff');
  }
  P.outline(); return ICO7[k] = P.canvas();
}
const ICOV7 = {};
function iconeVazio7(s) { if (ICOV7[s]) return ICOV7[s]; const P = new Pix(16, 16), c = '#3a3450', pt = (x, y) => { if ((x + y) % 2 === 0) P.p(x, y, c); };
  if (s === 'arma') for (let i = 0; i < 11; i++) pt(3 + i, 13 - i); else if (s === 'roupa') { for (let x = 4; x < 12; x++) { pt(x, 4); pt(x, 14); } for (let y = 4; y < 15; y++) { pt(4, y); pt(11, y); } }
  else if (s === 'cabeca') { for (let x = 3; x < 13; x++) pt(x, 11); for (let a = 0; a < 14; a++) pt(Math.round(8 + Math.cos(Math.PI + a / 13 * Math.PI) * 5), Math.round(11 + Math.sin(Math.PI + a / 13 * Math.PI) * 6)); }
  else for (let a = 0; a < 16; a++) pt(Math.round(8 + Math.cos(a / 16 * Math.PI * 2) * 5), Math.round(8 + Math.sin(a / 16 * Math.PI * 2) * 5));
  return ICOV7[s] = P.canvas(); }
const COR_M7 = { bau: '#ffd890', lume: '#ffb8d0', rita: '#ff9a7a', tiago: '#a8c8ff' };

telaEquip3 = function () {
  eq3();
  return new Promise(res => {
    const quem = G.grupo3.filter(m => ['bau', 'lume', 'rita', 'tiago'].includes(m.id));
    let ci = 0, si = 0, modo = 'slot', li = 0, top = 0, t = 0, mudou = 0, opts = [], brilho = null;
    const m = () => quem[ci];
    const abre = () => { const mm = m(), s = SLOTS3[si], E = equipDe3(mm.id), inv = eq3().inv;
      opts = [null, ...Object.keys(inv).filter(k => EQ3[k] && slotOk3(EQ3[k], s) && EQ3[k].who.includes(mm.id) && (inv[k] - emUso3(k) > 0 || E[s] === k))];
      li = Math.max(0, opts.indexOf(E[s] || null)); top = Math.max(0, li - 5); modo = 'item'; };
    const w = { type: 'equip7',
      update() {
        t++;
        if (modo === 'slot') {
          if (btnp('left')) { ci = (ci + quem.length - 1) % quem.length; mudou = t; sfx('select'); }
          if (btnp('right')) { ci = (ci + 1) % quem.length; mudou = t; sfx('select'); }
          if (navp('up')) { si = (si + SLOTS3.length - 1) % SLOTS3.length; sfx('move'); }
          if (navp('down')) { si = (si + 1) % SLOTS3.length; sfx('move'); }
          if (btnp('a')) { abre(); sfx('select'); }
          if (btnp('b') || btnp('menu')) { sfx('cancel'); salvar3(); closeWin(this); res(); }
        } else {
          if (navp('up')) { li = (li + opts.length - 1) % opts.length; sfx('move'); }
          if (navp('down')) { li = (li + 1) % opts.length; sfx('move'); }
          if (btnp('b')) { modo = 'slot'; sfx('cancel'); }
          if (btnp('a')) { const id = m().id, s = SLOTS3[si], k = opts[li], EE = eq3().eq; EE[id] = EE[id] || {}; if (k) EE[id][s] = k; else delete EE[id][s]; sfx('equip'); modo = 'slot'; brilho = { si, t }; salvar3(); }
          if (li < top) top = li; if (li > top + 5) top = li - 5;
        }
      },
      draw() {
        dimTela7();
        const mm = m(), id = mm.id, Wd = Math.min(W - 8, 384), Hd = 232, X = -OXW() + Math.floor((W - Wd) / 2), Y = 4, cor = COR_M7[id] || UIC.line;
        const k01 = Math.min(1, (t - mudou) / 10), S0 = statsEq7(mm), SP = modo === 'item' ? statsEq7(mm, { s: SLOTS3[si], k: opts[li] }) : null;
        bx.fillStyle = '#0e0a1a'; bx.fillRect(X + 2, Y + 2, Wd - 4, Hd - 4); box(X, Y, Wd, Hd);
        // abas com o rosto de cada um
        quem.forEach((q, j) => { const x = X + 8 + j * 28, y = Y + 7, sel = j === ci; bx.fillStyle = sel ? (COR_M7[q.id] || UIC.accent) : 'rgba(143,227,216,0.25)'; bx.fillRect(x - 1, y - 1, 26, 26); bx.fillStyle = '#0a0612'; bx.fillRect(x, y, 24, 24); bx.globalAlpha = sel ? 1 : 0.55; rosto6(unidFake7(q.id), x + 1, y + 1, 22); bx.globalAlpha = 1; });
        const nx = X + 12 + quem.length * 28;
        const nmW = X + Wd - 30 - nx; txtCabe7(mm.nome, nx, Y + 6, nmW / 1.5, { col: '#ffffff', sz: 1.5 }); txt(lineW(rich('EQUIPAMENTO  ·  nv ' + mm.lv)) <= nmW ? 'EQUIPAMENTO  ·  nv ' + mm.lv : cabe7('Equip. · nv ' + mm.lv, nmW), nx, Y + 24, { col: UIC.line });
        txt('< >', X + Wd - 10, Y + 10, { align: 'right', col: '#8a8099' });
        // o personagem no pedestal
        const cx = X + 56, cy = Y + 132; pedestal7(cx, cy, cor, t);
        desenhaCabe7(meia(sprMembro7(id, t)) || sprMembro7(id, t), cx, cy, 84 * (0.92 + 0.08 * k01), 86, t);
        // os encaixes
        const ex = X + 112, ey0 = Y + 40, E = equipDe3(id), lw0 = Wd - (ex - X) - 8;
        SLOTS3.forEach((s, j) => {
          const y = ey0 + j * 21, sel = j === si, kk = E[s], it = kk && EQ3[kk];
          if (sel && modo === 'slot') { bx.fillStyle = UIC.sel; bx.fillRect(ex - 2, y - 1, lw0 + 4, 20); bx.fillStyle = cor; bx.fillRect(ex - 2, y - 1, 2, 20); }
          bx.fillStyle = sel ? cor : 'rgba(143,227,216,0.35)'; bx.fillRect(ex, y, 18, 18); bx.fillStyle = '#0a0612'; bx.fillRect(ex + 1, y + 1, 16, 16);
          bx.drawImage(it ? iconeEq7(kk) : iconeVazio7(s), ex + 1, y + 1);
          if (brilho && brilho.si === j && t - brilho.t < 20) { bx.globalAlpha = 1 - (t - brilho.t) / 20; bx.fillStyle = '#ffffff'; bx.fillRect(ex, y, 18, 18); bx.globalAlpha = 1; }
          if (modo === 'slot') { txtCabe7(NOME_SLOT3[s], ex + 22, y - 1, lw0 - 24, { col: '#8a8099' }); txtCabe7(it ? it.nm : '—', ex + 22, y + 8, lw0 - 24, { col: it ? (it.fx && it.fx.length ? '#ffb8d0' : '#ffe8b0') : '#5a5068' }); }
        });
        // atributos com prévia
        const cols = Wd >= 330 ? 3 : 2, sy = Y + (cols === 3 ? 152 : 148), rh = cols === 3 ? 12 : 11, cw = Math.floor((Wd - 16) / cols);
        bx.fillStyle = 'rgba(143,227,216,0.25)'; bx.fillRect(X + 8, sy - 5, Wd - 16, 1);
        const MX = {}; for (const [s] of ST7) MX[s] = Math.max(1, ...quem.map(q => statsEq7(q)[s] || 0)) * 1.2;
        ST7.forEach(([s, nm, c], j) => { const x = X + 8 + (j % cols) * cw, y = sy + Math.floor(j / cols) * rh, v = S0[s], pv = SP ? SP[s] : v, bw = cw - 84;
          txt(nm, x, y, { col: '#b8aecb' }); txt(String(v), x + 50, y, { align: 'right', col: '#ffffff' });
          barraSt7(x + 54, y + 4, bw, v, pv, MX[s], c);
          if (pv !== v) txt((pv > v ? '+' : '') + (pv - v), x + 56 + bw, y, { col: pv > v ? '#9be58a' : '#ff6b6b' }); });
        // descrição embaixo
        const dh = cols === 3 ? 36 : 28, dy = Y + Hd - dh - 4; box(X + 4, dy, Wd - 8, dh, { bw: 1 });
        const kk = modo === 'item' ? opts[li] : E[SLOTS3[si]], it = kk && EQ3[kk], cols2 = Math.floor((Wd - 20) / 6);
        const dd = it ? it.d + ((it.fx || []).length ? ' [' + linhaMod3(it).split(' · ').slice(1).join(' · ') + ']' : '') : (modo === 'item' ? 'Deixar o espaço vazio.' : 'Vazio. A: escolher uma peça  ·  < >: outro personagem  ·  B: sair');
        void cols2; txtPaginas7(dd, X + 10, dy + 3, Wd - 24, cols === 3 ? 3 : 2, t - (this._dT || 0), { col: '#c8d4dc' }); if (this._dK !== kk + '|' + modo) { this._dK = kk + '|' + modo; this._dT = t; }
        // a lista de peças por cima dos encaixes
        if (modo === 'item') {
          const lx = ex - 4, ly = Y + 34, lw = lw0 + 8, nv = Math.min(6, opts.length);
          bx.fillStyle = '#120c22'; bx.fillRect(lx, ly, lw, 18 + nv * 15); box(lx, ly, lw, 18 + nv * 15, { bw: 1 });
          txtCabe7(NOME_SLOT3[SLOTS3[si]], lx + 6, ly + 3, lw - 40, { col: cor });
          if (opts.length > 6) txt((li + 1) + '/' + opts.length, lx + lw - 6, ly + 3, { align: 'right', col: '#6a6078' });
          opts.slice(top, top + 6).forEach((k2, n) => { const j = top + n, y = ly + 16 + n * 15, sel = j === li, it2 = k2 && EQ3[k2], cab = Math.floor((lw - 30) / 6);
            if (sel) { bx.fillStyle = UIC.sel; bx.fillRect(lx + 3, y - 1, lw - 6, 15); }
            if (it2) bx.drawImage(iconeEq7(k2), lx + 5, y - 1, 13, 13);
            void cab; txtCabe7(it2 ? it2.nm : '(tirar)', lx + 21, y + 1, lw - 26, { col: it2 ? (sel ? '#ffffff' : '#e0e0ec') : '#9aa8b4' }); });
        }
      } };
    openWin(w);
  });
};

// ---------- 2) AS CRIATURAS: carregar 4, o VIVEIRO guarda o resto ----------
const MAX_BAU7 = 4;
vagasVivo3 = function () { return MAX_BAU7; };
const viveiro7 = () => (G.flags.viveiro7 = G.flags.viveiro7 || []);
const capViveiro7 = () => 8 + (G.flags.casaBau6 ? 4 : 0) + (nivelLaco7() >= 4 ? 4 : 0);
const temViveiro7 = () => !!(G.flags.tutEngolir3 || (G.criaturas || []).length || viveiro7().length);
function arrumaVagas7() { G.criaturas = G.criaturas || []; while (G.criaturas.length > MAX_BAU7) viveiro7().push(G.criaturas.pop()); }
// capturar com o baú cheio: o novo vai direto para o Viveiro (se houver vaga)
{ const _en7 = engolir; engolir = async function (u, o) {
  arrumaVagas7(); const cheio = G.criaturas.length >= MAX_BAU7, cabe = viveiro7().length < capViveiro7();
  if (cheio && !cabe) { falaArena('O baú (' + MAX_BAU7 + ') e o Viveiro (' + capViveiro7() + ') estão cheios.'); sfx('cancel'); return; }
  const n0 = G.criaturas.length; vagasVivo3 = () => 99;
  try { await _en7.apply(this, arguments); } finally { vagasVivo3 = () => MAX_BAU7; }
  if (G.criaturas.length > n0 && cheio) { const c = G.criaturas.pop(); viveiro7().push(c); falaArena(criaNome3(c) + ' foi para o Viveiro da vila (' + viveiro7().length + '/' + capViveiro7() + ').'); }
}; }
{ const _a7 = arena3; arena3 = function () { arrumaVagas7(); return _a7.apply(this, arguments); }; }

// arte e números da criatura
function sprCria7(c, t) { const b = INIM3[c.id] || {}; try { if (b.manso) return b.manso(Math.floor(t / 10)); if (b.spr) return b.spr(t, ''); return caoMansoArt(Math.floor(t / 10)); } catch (e) { return null; } }
function statsCria7(c) {
  const b = INIM3[c.id] || {}, bat = !!c.batizado, bau = G.grupo3.find(m => m.id === 'bau') || {}, dom = 1 + (bau.dom || 10) / 200, kh = Math.min(1.1, 0.4 + c.lv * 0.04), ka = Math.min(0.95, 0.35 + c.lv * 0.03), L = nivelLaco7() >= 1 ? 1.1 : 1;
  return { mhp: Math.round((b.mhp || 300) * kh * (bat ? 1.4 : 1) * L), atkF: Math.round((b.atkF || 50) * ka * dom * (bat ? 1.3 : 1) * L), atkM: Math.round((b.atkM || 30) * ka * dom * (bat ? 1.3 : 1)), defF: b.defF || 0, defM: b.defM || 0, vel: b.vel || 10, ps: (b.ps || 3) + (nivelLaco7() >= 2 ? 1 : 0) };
}
const HUM7 = ['triste', 'quieto', 'contente', 'FELIZ'];
function coracoes7(x, y, n) { for (let i = 0; i < 3; i++) { const on = i < n, c = on ? '#ff7aa8' : '#3a2a40', px = x + i * 8; bx.fillStyle = c; bx.fillRect(px, y + 1, 2, 2); bx.fillRect(px + 3, y + 1, 2, 2); bx.fillRect(px, y + 2, 5, 2); bx.fillRect(px + 1, y + 4, 3, 1); bx.fillRect(px + 2, y + 5, 1, 1); } }

// a tela (no baú ou no Viveiro). Esquerda: cartões com o bicho animado. Direita: o escolhido grande + ficha.
async function telaCriaturas7(noViveiro = false) {
  arrumaVagas7();
  const fundo = { type: 'fundo7', update() {}, draw() { dimTela7(); } }; openWin(fundo);
  try { for (;;) { const sel = await escolheCria7(noViveiro); if (!sel) return; await acoesCria7(sel, noViveiro); } }
  finally { closeWin(fundo); }
}
// texto que NUNCA vaza: corta com reticências na largura dada, ou quebra em no máximo N linhas
function cabe7(s, maxPx) { s = String(s); if (lineW(rich(s)) <= maxPx) return s; while (s.length > 1 && lineW(rich(s + '…')) > maxPx) s = s.slice(0, -1); return s.replace(/\s+$/, '') + '…'; }
function txtCabe7(s, x, y, maxPx, o = {}) { txt(cabe7(s, maxPx), x, y, o); }
function txtLinhas7(s, x, y, maxPx, maxL, o = {}) {
  const cols = Math.max(4, Math.floor(maxPx / 6)), L = wrapRich(rich(String(s), o.col), cols), lh = o.lh || 11;
  const vis = L.slice(0, maxL); if (L.length > maxL && vis.length) { const ult = vis[vis.length - 1]; vis[vis.length - 1] = ult.slice(0, Math.max(0, ult.length - 1)).concat(rich('…', o.col)); }
  vis.forEach((ln, i) => TQ.push({ chars: ln, x: (x + TXO.x) / TXZ, y: (y + i * lh + TXO.y) / TXZ, n: 1e9, sz: 1 / TXZ, alpha: o.alpha }));
  return vis.length;
}
// texto longo dentro de uma caixa: quebra e, se passar das linhas, vira PÁGINAS que trocam sozinhas
function txtPaginas7(s, x, y, maxPx, maxL, t, o = {}) {
  const cols = Math.max(4, Math.floor(maxPx / 6)), L = wrapRich(rich(String(s), o.col), cols), pags = Math.max(1, Math.ceil(L.length / maxL)), p = Math.floor(t / 200) % pags, lh = o.lh || 11;
  L.slice(p * maxL, p * maxL + maxL).forEach((ln, i) => TQ.push({ chars: ln, x: (x + TXO.x) / TXZ, y: (y + i * lh + TXO.y) / TXZ, n: 1e9, sz: 1 / TXZ }));
  if (pags > 1) for (let k = 0; k < pags; k++) { bx.fillStyle = k === p ? '#ffffff' : '#4a4258'; bx.fillRect(x + maxPx - (pags - k) * 4, y + maxL * lh - 1, 2, 2); }
}

// a FICHA de uma criatura dentro de um retângulo (usada ao lado da lista na tela larga, e sozinha na estreita)
function fichaCria7(c, X0, Y0, w, h, t) {
  const b = INIM3[c.id] || {}, S = statsCria7(c), larga = w >= 200;
  const pw = larga ? Math.min(110, Math.floor(w * 0.45)) : w, cx = X0 + Math.floor(pw / 2), cy = Y0 + (larga ? 76 : 60);
  pedestal7(cx, cy, c.batizado ? '#ffd890' : '#c8a8ff', t); desenhaCabe7(sprCria7(c, t), cx, cy, pw - 10, larga ? 66 : 50, t, 2.5);
  // nome e estado (ao lado do pedestal na larga; embaixo dele na estreita)
  const fx = larga ? X0 + pw + 6 : X0 + 4, fy = larga ? Y0 + 4 : cy + 8, fw = larga ? X0 + w - fx : w - 8;
  const nm = criaNome3(c), big = lineW(rich(nm)) * 1.5 <= fw;
  txtCabe7(nm, fx, fy, fw / (big ? 1.5 : 1), { col: '#ffffff', sz: big ? 1.5 : 1 });
  let yy = fy + (big ? 18 : 12);
  txtCabe7(c.batizado ? b.nome : (b.nome || ''), fx, yy, fw, { col: '#c8a8ff' }); yy += 12;
  const xpN = 2 + c.lv, xpv = c.xp || 0; bx.fillStyle = 'rgba(255,216,144,0.15)'; bx.fillRect(fx, yy + 1, fw, 3); bx.fillStyle = '#ffd890'; bx.fillRect(fx, yy + 1, Math.round(fw * Math.min(1, xpv / xpN)), 3); yy += 5;
  txtCabe7('nv ' + c.lv + ' · ' + xpv + '/' + xpN + ' lutas', fx, yy, fw, { col: '#ffe8b0' }); yy += 12;
  coracoes7(fx, yy + 2, c.humor ?? 1); txtCabe7(HUM7[c.humor ?? 1] + (c.ferido ? ' · FERIDO' : '') + (c.quedas ? ' · quedas ' + c.quedas + '/3' : ''), fx + 28, yy, fw - 28, { col: c.ferido ? '#ff7a7a' : '#ff9ac0' }); yy += 12;
  if (larga) yy += 2 + 11 * txtLinhas7(PAPEL_CRIA3[c.id] || '', fx, yy, fw, 3, { col: '#c8d4dc' });
  else { txtCabe7(PAPEL_CRIA3[c.id] || '', fx, yy, fw, { col: '#c8d4dc' }); yy += 12; }
  // números (como entra na luta)
  const sy = Math.max(yy + 4, larga ? Y0 + 90 : yy + 4), cols = w >= 200 ? 3 : 2, cw = Math.floor(w / cols);
  bx.fillStyle = 'rgba(143,227,216,0.25)'; bx.fillRect(X0, sy - 4, w, 1);
  const NS = [['PV', S.mhp, '#9be58a'], ['ATQ', S.atkF, '#ff9a50'], ['MAG', S.atkM, '#d0a8ff'], ['DEF', S.defF, '#8fb0ff'], ['VEL', S.vel, '#ffe066'], ['PASSOS', S.ps, '#8fe3d8']];
  NS.forEach(([n2, v, cc], j) => { const x = X0 + (j % cols) * cw, y = sy + Math.floor(j / cols) * 11; txt(n2, x, y, { col: '#b8aecb' }); txt(String(v), x + cw - 8, y, { align: 'right', col: cc }); });
  // golpes
  let gy = sy + Math.ceil(NS.length / cols) * 11 + 3; const fim = Y0 + h;
  if (gy + 12 > fim) return; txt('GOLPES', X0, gy, { col: '#8fe3d8' }); gy += 11;
  for (const k of Object.keys(TEC3).filter(k => TEC3[k].cria && TEC3[k].quem === c.id)) { if (gy + 11 > fim) break; const T = TEC3[k], tr = T.batiz && !c.batizado, dir = T.ac + ' AÇ' + (T.rec ? ' · rec ' + T.rec : ''), dw = lineW(rich(dir));
    txtCabe7((tr ? '[nome] ' : '· ') + T.nm, X0, gy, w - dw - 8, { col: tr ? '#6a6078' : '#e0e0ec' }); txt(dir, X0 + w, gy, { align: 'right', col: tr ? '#5a5068' : '#a8a0b8' }); gy += 11; }
}
function moldura7() { const Wd = Math.min(W - 8, 400), X = -OXW() + Math.floor((W - Wd) / 2); return { Wd, Hd: 232, X, Y: 4 }; }
function escolheCria7(noViveiro) {
  return new Promise(res => {
    let aba = 0, i = 0, top = 0, t = 0, ficha = false;
    const lista = () => aba === 0 ? G.criaturas : viveiro7(), estreita = () => moldura7().Wd < 330;
    const nVis = () => estreita() ? 5 : 5;
    const w = { type: 'cria7',
      update() { t++; const L = lista();
        if (ficha) { if (btnp('b') || btnp('menu')) { ficha = false; sfx('cancel'); } else if (btnp('a')) { sfx('select'); closeWin(this); res({ c: L[i], lugar: aba === 0 ? 'bau' : 'viv' }); } return; }
        if (noViveiro && (btnp('left') || btnp('right'))) { aba = 1 - aba; i = 0; top = 0; sfx('select'); }
        if (L.length) { if (navp('up')) { i = (i + L.length - 1) % L.length; sfx('move'); } if (navp('down')) { i = (i + 1) % L.length; sfx('move'); } }
        if (i < top) top = i; if (i > top + nVis() - 1) top = i - nVis() + 1;
        if (btnp('a') && L[i]) { sfx('select'); if (estreita()) ficha = true; else { closeWin(this); res({ c: L[i], lugar: aba === 0 ? 'bau' : 'viv' }); } }
        if (btnp('b') || btnp('menu')) { sfx('cancel'); closeWin(this); res(null); } },
      draw() {
        dimTela7();
        const { Wd, Hd, X, Y } = moldura7(), L = lista(), c = L[i], est = estreita();
        bx.fillStyle = '#0e0a1a'; bx.fillRect(X + 2, Y + 2, Wd - 4, Hd - 4); box(X, Y, Wd, Hd);
        if (ficha && c) { txtCabe7('Ficha', X + 8, Y + 7, Wd - 16, { col: '#ffe8b0' }); fichaCria7(c, X + 8, Y + 22, Wd - 16, Hd - 42, t); txtCabe7('A: ações   B: voltar à lista', X + Wd / 2 - Math.min(Wd - 16, lineW(rich('A: ações   B: voltar à lista'))) / 2, Y + Hd - 13, Wd - 16, { col: '#6a6078' }); return; }
        // abas (encolhem para caber)
        const nb = 'Baú ' + G.criaturas.length + '/' + MAX_BAU7, nv = 'Viveiro ' + viveiro7().length + '/' + capViveiro7();
        const abas = noViveiro ? [nb, nv] : ['Inventário vivo ' + G.criaturas.length + '/' + MAX_BAU7];
        let ax = X + 8; abas.forEach((s2, j) => { const wv = lineW(rich(s2)) + 12, on = j === aba; box(ax, Y + 6, wv, 15, { fill: on ? 'rgba(255,216,144,0.22)' : 'rgba(20,16,36,0.9)', edge: on ? '#ffd890' : '#4a4258', bw: 1 }); txt(s2, ax + 6, Y + 8, { col: on ? '#ffe8b0' : '#8a8099' }); ax += wv + 4; });
        const dir = X + Wd - 8; let lacoX = dir; if (noViveiro) { txt('< >', dir, Y + 9, { align: 'right', col: '#8a8099' }); lacoX = dir - 24; }
        const espaco = lacoX - ax - 4, sl = 'Laço: ' + NOME_LACO7[nivelLaco7()], sc = 'Laço ' + nivelLaco7() + '/5';
        if (lineW(rich(sl)) <= espaco) txt(sl, lacoX, Y + 9, { align: 'right', col: '#c8a8ff' }); else if (lineW(rich(sc)) <= espaco) txt(sc, lacoX, Y + 9, { align: 'right', col: '#c8a8ff' });
        // cartões
        const lx = X + 6, lw = est ? Wd - 12 : Math.min(150, Math.floor(Wd * 0.4)), ch = 34;
        if (!L.length) txtLinhas7(aba === 0 ? 'Ninguém dentro do baú. Engula uma criatura com 40% da vida ou menos.' : 'O Viveiro está vazio.', lx + 4, Y + 32, lw - 8, 4, { col: '#8a8099' });
        L.slice(top, top + nVis()).forEach((q, n) => { const j = top + n, y = Y + 26 + n * ch, on = j === i;
          box(lx, y, lw, ch - 3, { fill: on ? 'rgba(60,44,90,0.95)' : 'rgba(18,14,32,0.95)', edge: on ? '#ffd890' : q.ferido ? '#ff6a6a' : '#4a4258', bw: 1 });
          bx.fillStyle = '#0a0612'; bx.fillRect(lx + 3, y + 3, 25, 25); desenhaCabe7(sprCria7(q, t + j * 17), lx + 15, y + 26, 24, 22, on ? t : 0, 1);
          const nvS = 'nv ' + q.lv, nvW = lineW(rich(nvS)); txtCabe7(criaNome3(q), lx + 32, y + 3, lw - 32 - nvW - 10, { col: on ? '#ffffff' : '#d8d0e8' }); txt(nvS, lx + lw - 5, y + 3, { align: 'right', col: '#ffe8b0' });
          coracoes7(lx + 32, y + 17, q.humor ?? 1);
          const tag = q.ferido ? ['FERIDO', '#ff7a7a'] : aba === 0 && j === 0 ? ['1ª a sair', '#8fe3d8'] : null; if (tag) txtCabe7(tag[0], lx + lw - 5 - Math.min(lw - 66, lineW(rich(tag[0]))), y + 16, lw - 66, { col: tag[1] });
          if (est) txtCabe7(PAPEL_CRIA3[q.id] || '', lx + 64, y + 16, lw - 64 - (tag ? lineW(rich(tag[0])) + 10 : 6), { col: '#8a8099' }); });
        if (L.length > nVis()) txt((i + 1) + '/' + L.length, lx + lw, Y + Hd - 26, { align: 'right', col: '#6a6078' });
        // a ficha do marcado, ao lado (tela larga)
        if (!est && c) fichaCria7(c, lx + lw + 10, Y + 26, X + Wd - (lx + lw + 10) - 8, Hd - 44, t);
        const dica = est ? 'A: ficha   B: voltar' : 'A: ' + (noViveiro ? 'trocas e ações' : 'ações') + '   B: voltar';
        txt(cabe7(dica, Wd - 16), X + Wd / 2, Y + Hd - 13, { align: 'center', col: '#6a6078' });
      } };
    openWin(w);
  });
}
async function acoesCria7({ c, lugar }, noViveiro) {
  const dia = Math.floor(hora3() / 1440), Lb = G.criaturas;
  const ops = [];
  if (lugar === 'bau') {
    ops.push({ k: 'frente', label: 'Pôr na frente', d: 'Vira a primeira a sair quando o baú solta (a lista da luta começa por ela).', disabled: Lb.indexOf(c) === 0 });
    ops.push({ k: 'brincar', label: 'Brincar', d: 'Uma vez por dia: humor +1 e +1 luta de experiência. (No Vão de dentro dá para fazer mais.)', disabled: c.brincou === dia });
    if (noViveiro) ops.push({ k: 'guardar', label: 'Guardar no Viveiro', d: 'Fica no cercado da vila. Viveiro ' + viveiro7().length + '/' + capViveiro7() + '.', disabled: viveiro7().length >= capViveiro7() });
  } else {
    ops.push({ k: 'levar', label: G.criaturas.length < MAX_BAU7 ? 'Levar no baú' : 'Trocar com uma do baú', d: G.criaturas.length < MAX_BAU7 ? 'Vai para dentro do baú (' + G.criaturas.length + '/' + MAX_BAU7 + ').' : 'O baú está cheio: escolha quem fica no Viveiro no lugar.' });
  }
  ops.push({ k: 'libertar', label: 'Libertar', d: 'Soltar de vez, fora da luta. Abre uma vaga' + (c.batizado ? ' (e uma vaga de NOME)' : '') + '. Não tem volta.' }, { k: 'vagas42', label: 'Vagas e limites', d: 'No baú ' + G.criaturas.length + '/' + MAX_BAU7 + ' · Viveiro ' + viveiro7().length + '/' + capViveiro7() + ' · com nome ' + batizados3() + '/' + vagasNome3() + ' · soltas na luta ' + controle3(G.grupo3.find(m => m.id === 'bau')) + '.' }, { k: 'voltar', label: 'Voltar', d: '' });
  const j = await list({ x: -OXW() + Math.max(6, (W - 170) / 2), y: 96, w: 170, title: criaNome3(c), items: ops, desc: n => ops[n] && ops[n].d, descY: 196, allowDisabled: true });
  if (j < 0 || ops[j].disabled) return; const k = ops[j].k;
  if (k === 'vagas42') { const b0 = G.grupo3.find(m => m.id === 'bau');   // v42: as quatro contas, explicadas
    await say('[Quatro contas diferentes. — NO BAÚ: quem vai junto para as lutas (' + G.criaturas.length + '/' + MAX_BAU7 + '). NO VIVEIRO: quem mora no cercado da vila (' + viveiro7().length + '/' + capViveiro7() + '); dá para trocar quando quiser.]', 'sis');
    await say('[COM NOME: quantas podem ser batizadas no Grimório, contando baú e Viveiro (' + batizados3() + '/' + vagasNome3() + '; 2, +1 no nível 45 do baú, +1 no 60, no máximo 4). O nome é para sempre: para abrir vaga antes, só libertando um batizado.]', 'sis');
    await say('[SOLTAS NA LUTA: quantas podem estar fora da tampa ao mesmo tempo (' + controle3(b0) + '; 2, +1 no nível 50, +1 com o acessório de domador).]', 'sis'); return; }
  if (k === 'frente') { Lb.splice(Lb.indexOf(c), 1); Lb.unshift(c); sfx('item'); }
  if (k === 'brincar') { c.brincou = dia; c.humor = Math.min(3, (c.humor ?? 1) + 1); xpCria7(c, 1); sfx('item'); await say('* ' + criaNome3(c) + ' traz um graveto. Você engole o graveto. Ele fica ofendido, depois acha graça.'); }
  if (k === 'guardar') { Lb.splice(Lb.indexOf(c), 1); viveiro7().push(c); sfx('door'); await say('* A tampa abre de lado e ' + criaNome3(c) + ' pula no cercado. Fareja tudo. Escolhe um canto. É dele agora.'); }
  if (k === 'levar') {
    const V = viveiro7();
    if (G.criaturas.length < MAX_BAU7) { V.splice(V.indexOf(c), 1); G.criaturas.push(c); sfx('chomp'); }
    else { const L = G.criaturas.map(q => ({ label: criaNome3(q), right: 'nv ' + q.lv, d: (INIM3[q.id] || {}).nome + ' · ' + (PAPEL_CRIA3[q.id] || '') }));
      const q = await list({ x: -OXW() + Math.max(6, (W - 170) / 2), y: 80, w: 170, title: 'Quem fica no Viveiro?', items: L, desc: n => L[n] && L[n].d, descY: 196 });
      if (q < 0) return; const sai = G.criaturas[q]; G.criaturas[q] = c; V.splice(V.indexOf(c), 1, sai); sfx('chomp');
      await say('* ' + criaNome3(sai) + ' sai da tampa e vai cheirar o cercado. ' + criaNome3(c) + ' pula para dentro. Ninguém foi descartado.'); }
  }
  if (k === 'libertar') { const r = await escolhaD20('* Libertar ' + criaNome3(c) + '? Ele vai embora para o mato e não volta.', [{ curto: 'Libertar', txt: 'Abrir a tampa e deixar ir.' }, { curto: 'Não', txt: 'Ficar com ele.' }], 'n');
    if (r.i === 0) { const L = lugar === 'bau' ? Lb : viveiro7(); L.splice(L.indexOf(c), 1); await say('* ' + criaNome3(c) + ' olha para trás uma vez antes de sumir no mato.'); } }
  salvar3();
}
function xpCria7(c, n) { c.xp = (c.xp || 0) + n; while (c.xp >= 2 + c.lv) { c.xp -= 2 + c.lv; c.lv++; } }
telaVivo3 = () => telaCriaturas7(false);

// ---------- 3) O VÃO DE DENTRO (laço progressivo) ----------
const LACO7 = [0, 4, 10, 20, 35, 55], NOME_LACO7 = ['Estranho', 'Conhecido', 'Morada', 'Ninho', 'Jardim', 'Coração do Vão'];
const EFEITO_LACO7 = ['—', 'Criaturas soltas: +10% PV e ATQ.', 'Criaturas soltas: +1 passo.', '+1 criatura em campo ao mesmo tempo.', 'Com criatura sua em campo, o baú leva 10% menos dano. Viveiro +4 vagas.', 'Entram com GRITO e o baú cura 5% a cada criatura solta.'];
const laco7 = () => (G.flags.laco7 || 0);
function nivelLaco7() { const l = laco7(); let n = 0; for (let i = 1; i < LACO7.length; i++) if (l >= LACO7[i]) n = i; return n; }
// efeitos
{ const _c7 = controle3; controle3 = function () { return _c7.apply(this, arguments) + (nivelLaco7() >= 3 ? 1 : 0); }; }
{ const _s7 = soltar; soltar = async function (u) {
  const n0 = AR ? AR.u.length : 0; const r = await _s7.apply(this, arguments);
  if (AR && AR.u.length > n0) { const inv = AR.u[AR.u.length - 1], N = nivelLaco7(); if (inv && inv.invocada) {
    if (N >= 1) { inv.mhp = Math.round(inv.mhp * 1.1); inv.hp = Math.round(inv.hp * 1.1); inv.atkF = Math.round(inv.atkF * 1.1); }
    if (N >= 2) { inv.psMax = (inv.psMax || 3) + 1; inv.ps = (inv.ps || 3) + 1; }
    if (N >= 5) { aplicarEst3(inv, 'grito', 2, 100, true); if (u && u.hp > 0) { const h = Math.round(u.mhp * 0.05); u.hp = Math.min(u.mhp, u.hp + h); num(u, '+' + h, '#8aff9a'); } }
  } }
  return r;
}; }
{ const _d7 = dano; dano = function (u, v) { if (u && u.id === 'bau' && u.lado === 'p' && nivelLaco7() >= 4 && emCampo3().length && v > 0) arguments[1] = Math.max(1, Math.round(v * 0.9)); return _d7.apply(this, arguments); }; }

function vaoDentro7() {
  arrumaVagas7();
  const C = G.criaturas, dia = Math.floor(hora3() / 1440);
  const bichos = C.map((c, i) => ({ c, x: 0.3 + 0.4 * Math.random(), y: 0.35 + 0.35 * Math.random(), vx: 0, vy: 0, esp: 30 + i * 20, dir: 1 }));
  const letras = Array.from({ length: 26 }, () => ({ x: Math.random(), y: Math.random(), v: 0.0006 + Math.random() * 0.001, l: 'ABCDEFGHIJLMNOPQRSTUVXZ'[Math.floor(Math.random() * 23)] }));
  return new Promise(res => {
    let t = 0, i = 0, menu = false, msg = null;
    const w = { type: 'vao7',
      update() { t++;
        for (const b of bichos) { if (--b.esp <= 0) { b.esp = 60 + Math.random() * 120; const a = Math.random() * 6.28, s = Math.random() < 0.3 ? 0 : 0.0025; b.vx = Math.cos(a) * s; b.vy = Math.sin(a) * s * 0.5; }
          b.x = Math.max(0.2, Math.min(0.8, b.x + b.vx)); b.y = Math.max(0.36, Math.min(0.74, b.y + b.vy)); if (b.vx) b.dir = Math.sign(b.vx); }
        for (const L of letras) { L.y -= L.v; if (L.y < -0.05) { L.y = 1.05; L.x = Math.random(); } }
        if (msg && --msg.t <= 0) msg = null;
        if (menu) return;
        if (C.length) { if (navp('left') || navp('up')) { i = (i + C.length - 1) % C.length; sfx('move'); } if (navp('right') || navp('down')) { i = (i + 1) % C.length; sfx('move'); } }
        if (btnp('a') && C[i]) { menu = true; sfx('select'); interage7(C[i], dia).then(s => { menu = false; if (s) msg = { s, t: 200 }; }); }
        if (btnp('b') || btnp('menu')) { sfx('cancel'); closeWin(this); salvar3(); res(); } },
      draw() {
        TQ.length = 0; if (UITQ0 > 0) UITQ0 = 0; const O = OXW(), X = -O, N = nivelLaco7();
        // o escuro do Vão
        const g = bx.createLinearGradient(0, 0, 0, 240); g.addColorStop(0, '#0a0618'); g.addColorStop(1, '#1a0e30'); bx.fillStyle = g; bx.fillRect(X - 2, -2, W + 4, 244);
        for (const L of letras) if (L.y * 240 > 60 && L.y * 240 < 86) txt(L.l, X + L.x * W, L.y * 240, { col: '#ffd890', alpha: 0.18 + 0.15 * Math.sin(t * 0.03 + L.x * 9) });
        // a ilha (cresce com o laço)
        const icx = X + W / 2, icy = 150, rw = Math.min(W * 0.4, 170) + N * 6, rh = 46 + N * 3;
        bx.fillStyle = '#2a1a40'; bx.beginPath(); bx.ellipse(icx, icy + 10, rw, rh * 0.75, 0, 0, Math.PI); bx.fill();
        bx.fillStyle = '#3a2a1a'; bx.beginPath(); bx.ellipse(icx, icy + 4, rw, rh * 0.55, 0, 0, Math.PI * 2); bx.fill();
        bx.fillStyle = N >= 1 ? '#3a7a3a' : '#5a4a3a'; bx.beginPath(); bx.ellipse(icx, icy, rw, rh * 0.5, 0, 0, Math.PI * 2); bx.fill();
        if (N >= 1) for (let k = 0; k < 18; k++) { const a = k * 2.4, r = (k % 5) / 5; bx.fillStyle = ['#ff9ac0', '#ffe060', '#8fe3ff'][k % 3]; bx.fillRect(Math.round(icx + Math.cos(a) * rw * 0.85 * r), Math.round(icy + Math.sin(a) * rh * 0.4 * r), 2, 2); }
        if (N >= 2) { const nx = icx - rw * 0.6, ny = icy - 10; bx.fillStyle = '#7a5030'; bx.beginPath(); bx.ellipse(nx, ny, 14, 6, 0, 0, Math.PI * 2); bx.fill(); bx.fillStyle = '#c8a050'; bx.beginPath(); bx.ellipse(nx, ny - 1, 10, 3, 0, 0, Math.PI * 2); bx.fill(); }
        if (N >= 3) { const tx = icx + rw * 0.62, ty = icy - 6; bx.fillStyle = '#5a3a20'; bx.fillRect(tx - 2, ty - 30, 4, 30); bx.fillStyle = '#2a6a3a'; bx.beginPath(); bx.arc(tx, ty - 36, 14, 0, 7); bx.fill(); bx.fillStyle = '#ffd890'; for (let k = 0; k < 4; k++) bx.fillRect(Math.round(tx - 8 + k * 5), Math.round(ty - 40 + (k % 2) * 6), 2, 2); }
        if (N >= 4) { const px = icx + rw * 0.2, py = icy + 12; bx.fillStyle = '#2a5a8a'; bx.beginPath(); bx.ellipse(px, py, 22, 6, 0, 0, Math.PI * 2); bx.fill(); bx.fillStyle = '#8fe3ff'; bx.fillRect(px - 8, py - 1, 6, 1);
          for (let k = 0; k < 6; k++) { const a = t * 0.02 + k; bx.fillStyle = 'rgba(255,240,150,' + (0.4 + 0.4 * Math.sin(t * 0.1 + k)) + ')'; bx.fillRect(Math.round(px + Math.cos(a) * 30), Math.round(py - 14 + Math.sin(a * 1.3) * 8), 1, 1); } }
        if (N >= 5) { const hx = icx, hy = icy - 56 + Math.sin(t * 0.04) * 3; luz3(hx, hy, 40, '#ffd890', 0.35); bx.fillStyle = '#ffb040'; bx.beginPath(); bx.moveTo(hx, hy - 7); bx.lineTo(hx + 6, hy); bx.lineTo(hx, hy + 8); bx.lineTo(hx - 6, hy); bx.fill(); bx.fillStyle = '#fff0b0'; bx.fillRect(hx - 1, hy - 3, 2, 4); }
        // o baú no meio e os bichos
        const bau = sprMembro7('bau', t); desenhaCabe7(meia(bau) || bau, icx, icy - 2, 40, 40, t, 1);
        const D = bichos.map((b, k) => ({ b, k })).sort((a, b2) => a.b.y - b2.b.y);
        for (const { b, k } of D) { const px = X + b.x * W, py = 92 + b.y * 90, img = sprCria7(b.c, t + k * 13); if (!img) continue;
          const esc = Math.min(1.5, 34 / img.height, 40 / img.width), w2 = Math.round(img.width * esc), h2 = Math.round(img.height * esc);
          bx.save(); if (b.dir < 0) { bx.translate(Math.round(px), 0); bx.scale(-1, 1); bx.translate(-Math.round(px), 0); } bx.drawImage(img, Math.round(px - w2 / 2), Math.round(py - h2 + (b.vx ? Math.abs(Math.sin(t * 0.3)) * -2 : 0)), w2, h2); bx.restore();
          if (k === i) { const ay = py - h2 - 6 + Math.sin(t * 0.15) * 2; bx.fillStyle = '#ffd890'; bx.fillRect(Math.round(px) - 2, Math.round(ay), 5, 1); bx.fillRect(Math.round(px) - 1, Math.round(ay) + 1, 3, 1); bx.fillRect(Math.round(px), Math.round(ay) + 2, 1, 1); }
          if (b.c.vao7 === dia) txt('♥', px + w2 / 2, py - h2, { col: '#ff9ac0' }); }
        // painel do laço
        const pw = Math.min(W - 12, 320); box(X + 6, 6, pw, 48, { fill: 'rgba(20,10,36,0.9)', edge: '#c8a8ff' });
        const prox = LACO7[N + 1], l = laco7();
        txtCabe7((pw > 270 ? 'O VÃO DE DENTRO  ·  ' : '') + 'Laço: ' + NOME_LACO7[N] + ' (' + N + '/5)', X + 12, 9, pw - 12, { col: '#e8d8ff' });
        bx.fillStyle = 'rgba(200,168,255,0.2)'; bx.fillRect(X + 12, 22, pw - 12, 3); bx.fillStyle = '#c8a8ff'; bx.fillRect(X + 12, 22, Math.round((pw - 12) * (prox ? (l - LACO7[N]) / (prox - LACO7[N]) : 1)), 3);
        txtLinhas7(prox ? 'Próximo (' + l + '/' + prox + '): ' + EFEITO_LACO7[N + 1] : 'Tudo aberto. O Vão é casa.', X + 12, 28, pw - 12, 2, { col: '#a898c8' });
        // quem está marcado
        const c = C[i];
        if (!C.length) txtLinhas7('Ninguém aqui dentro. Engula uma criatura e ela passa a morar no Vão.', X + 12, 206, W - 24, 2, { col: '#a898c8' });
        else if (c) { box(X + 6, 206, W - 12, 28, { fill: 'rgba(20,10,36,0.9)', edge: '#4a3a68' }); txtCabe7(criaNome3(c) + '  nv ' + c.lv + '  ' + HUM7[c.humor ?? 1] + (c.ferido ? '  FERIDO' : ''), X + 12, 209, W - 24, { col: '#ffffff' });
          txtCabe7(c.vao7 === dia ? (W > 300 ? 'Já passou um tempo com você hoje.  B: sair do Vão' : 'Hoje já ficou com você.  B: sair') : (W > 300 ? 'A: brincar, treinar ou cuidar (1 vez por dia)  ·  B: sair do Vão' : 'A: interagir   B: sair'), X + 12, 220, W - 24, { col: '#8a8099' }); }
        if (msg) { const mw = Math.min(W - 24, lineW(rich(msg.s)) + 16), nl = Math.min(2, wrapRich(rich(msg.s), Math.floor((mw - 12) / 6)).length), mh = 6 + nl * 11, my = 200 - mh; box(X + W / 2 - mw / 2, my, mw, mh, { fill: 'rgba(40,24,10,0.94)', edge: '#ffd890' }); txtLinhas7(msg.s, X + W / 2 - mw / 2 + 6, my + 3, mw - 12, 2, { col: '#ffe8b0', alpha: Math.min(1, msg.t / 20) }); }
      } };
    openWin(w);
  });
}
async function interage7(c, dia) {
  if (c.vao7 === dia) { await say('* ' + criaNome3(c) + ' está dormindo enrolado num canto da ilha. Amanhã.'); return null; }
  const ops = [{ k: 'brincar', label: 'Brincar', d: 'Humor +1.' }, { k: 'treinar', label: 'Treinar', d: '+1 luta de experiência (+2 se estiver feliz).' }, { k: 'cuidar', label: 'Cuidar', d: 'Tira o FERIDO e zera as quedas seguidas. Humor não cai.' }];
  const j = await list({ x: -OXW() + Math.max(6, (W - 150) / 2), y: 120, w: 150, title: criaNome3(c), items: ops, desc: n => ops[n] && ops[n].d, descY: 196 });
  if (j < 0) return null; const k = ops[j].k, n0 = nivelLaco7(); c.vao7 = dia;
  if (k === 'brincar') { c.humor = Math.min(3, (c.humor ?? 1) + 1); sfx('item'); }
  if (k === 'treinar') { xpCria7(c, (c.humor ?? 1) >= 3 ? 2 : 1); sfx('hit'); }
  if (k === 'cuidar') { c.ferido = false; c.quedas = 0; sfx('heal'); }
  G.flags.laco7 = laco7() + 1 + ((c.humor ?? 1) >= 3 ? 1 : 0);
  const N = nivelLaco7(); salvar3();
  if (N > n0) { sfx('rune'); await say('* O Vão em volta de vocês muda. ' + ['', 'Nasce grama na ilha. Umas flores, tímidas.', 'Alguém fez um ninho de palha. Ninguém admite quem.', 'Uma árvore cresceu enquanto vocês não olhavam.', 'Um laguinho, e vaga-lumes que não existem lá fora.', 'No alto, um coração de âmbar acende. Bate no mesmo ritmo que a tampa.'][N] + ' [Laço: ' + NOME_LACO7[N] + '. ' + EFEITO_LACO7[N] + ']'); }
  return { brincar: criaNome3(c) + ' corre em volta de você até cansar. +Laço', treinar: criaNome3(c) + ' treina o golpe até acertar. +Laço', cuidar: 'Você lambe a ferida de ' + criaNome3(c) + '. Ele deixa. +Laço' }[k];
}

// ---------- menus: Formação e criaturas ----------
{ const G0 = SEDE_EXTRA3.find(q => q.k === 'grupoC'); if (G0) { G0.cond = () => true; G0.run = async () => {
  for (;;) { const L = [{ label: 'Criaturas (' + (G.criaturas || []).length + '/' + MAX_BAU7 + ')', d: 'Quem mora dentro do baú: fichas animadas, golpes, ordem de saída.', run: () => telaCriaturas7(false) },
    { label: 'Entrar no Vão', d: 'O baú entra no próprio Vão, onde as criaturas vivem. Brincar, treinar, cuidar. O LAÇO dá vantagens na luta. Laço: ' + NOME_LACO7[nivelLaco7()] + '.', run: vaoDentro7, cond: () => (G.criaturas || []).length > 0 },
    ...['filhoteV', 'batizar', 'formacao'].map(k => typeof SEDE_SUB3 !== 'undefined' && SEDE_SUB3[k]).filter(X => X && (!X.cond || X.cond()))].filter(X => !X.cond || X.cond());
    const i = await list({ x: -OXW() + Math.max(6, W - 170), y: 70, w: 160, title: 'Formação e criaturas', items: L.map(X => ({ label: X.label, d: X.d })), desc: n => L[n] && L[n].d, descY: 200 }); if (i < 0) return; await L[i].run(); salvar3(); } }; } }

// ---------- 4) O VIVEIRO no mapa da vila ----------
Object.assign(VMLUG, { viveiro7: [[39, 7], [38, 7], [40, 7]] });
{ const _vx7 = vmExtraObjs; vmExtraObjs = function (obj, set, T) { _vx7.apply(this, arguments); if (temViveiro7()) obj('viveiro7', 37, 4, 5, 3, { nome: 'Viveiro do Baú', porta: [39, 7] }); }; }
{ const _vs7 = vmAssinatura; vmAssinatura = function () { return _vs7.apply(this, arguments) + '|viv' + (temViveiro7() ? 1 : 0); }; }
function viveiroArt7(noite) {
  const w = 80, h = 64, c = mk(w, h), x = c.getContext('2d'), base = h - 4;
  px5(x, '#4a7a3a', 2, base - 40, w - 4, 40); for (let i = 0; i < 40; i++) px5(x, i % 2 ? '#5a8a4a' : '#3a6a2a', 4 + (i * 17) % (w - 8), base - 38 + (i * 7) % 36, 2, 1);
  // o galpãozinho no fundo, à esquerda, com feno
  px5(x, '#7a5034', 6, base - 52, 26, 18); for (let i = 6; i < 32; i += 4) px5(x, '#5a3a20', i, base - 52, 1, 18); telhado5(x, 2, base - 64, 34, 14, '#8a4a2a', true);
  px5(x, '#2a1a10', 14, base - 46, 9, 12); px5(x, '#d8b860', 26, base - 40, 8, 6); px5(x, '#c8a050', 27, base - 42, 6, 2);
  px5(x, '#6a6a7a', 52, base - 14, 16, 5); px5(x, '#5ab0e8', 53, base - 13, 14, 2);   // bebedouro
  // a cerca
  for (let i = 0; i < w; i += 8) { px5(x, '#6a4428', i, base - 44, 3, 44); px5(x, '#8a6040', i, base - 44, 3, 2); }
  for (const yy of [base - 38, base - 22, base - 6]) { px5(x, '#8a6040', 0, yy, w, 2); px5(x, '#5a3a20', 0, yy + 2, w, 1); }
  px5(x, '#3a6a2a', 30, base - 6, 20, 6); px5(x, '#8a6040', 30, base - 44, 2, 40); px5(x, '#8a6040', 48, base - 44, 2, 40);   // a porteira aberta
  // a placa: uma tampinha de baú pintada
  px5(x, '#c89a30', 34, base - 54, 12, 7); px5(x, '#8a6010', 34, base - 48, 12, 1); px5(x, '#2a1a10', 39, base - 52, 2, 2);
  if (noite) { x.globalAlpha = 0.35; px5(x, '#0a0a20', 0, 0, w, h); x.globalAlpha = 1; px5(x, '#ffd890', 18, base - 44, 2, 2); }
  return c;
}
{ const _va7 = vmArt; vmArt = function (o, noite) { if (o.k === 'viveiro7') { const k = 'viv7' + (noite ? 'n' : ''); return A3[k] || (A3[k] = viveiroArt7(noite)); } return _va7.apply(this, arguments); }; }
// os bichos do Viveiro andam dentro do cercado
const VIV_AND7 = [];
{ const _vd7 = vmDesenha; vmDesenha = function (t) {
  const r = _vd7.apply(this, arguments);
  if (!VMG.objs || UI.top()) return r; const o = VMG.objs.find(q => q.k === 'viveiro7'); if (!o) return r;
  const [cx, cy] = VM.cam, V = viveiro7().slice(0, 6), x0 = o.x * 16 + 6 - cx, y0 = (o.y + o.h) * 16 - 30 - cy;
  V.forEach((c, k) => { const s = VIV_AND7[k] || (VIV_AND7[k] = { x: 10 + k * 11, y: 6 + (k % 3) * 6, vx: 0.15, esp: 0 });
    if (--s.esp <= 0) { s.esp = 80 + Math.random() * 160; s.vx = Math.random() < 0.4 ? 0 : (Math.random() < 0.5 ? -0.2 : 0.2); } s.x = Math.max(4, Math.min(64, s.x + s.vx));
    const img = meia(sprCria7(c, t + k * 11)) || sprCria7(c, t); if (!img) return; const esc = Math.min(0.6, 16 / img.height, 18 / img.width), w2 = Math.round(img.width * esc), h2 = Math.round(img.height * esc);
    bx.save(); const px = Math.round(x0 + s.x); if (s.vx < 0) { bx.translate(px, 0); bx.scale(-1, 1); bx.translate(-px, 0); } bx.drawImage(img, px - w2 / 2, Math.round(y0 + s.y - h2 + (s.vx ? -Math.abs(Math.sin(t * 0.25)) : 0)), w2, h2); bx.restore(); });
  return r;
}; }
{ const _vu7 = vmUsar; vmUsar = async function (o) {
  if (o.k === 'viveiro7') {
    if (!G.flags.viveiroVisto7) { G.flags.viveiroVisto7 = true; await say('* Um cercado de madeira nova, com galpão, feno, bebedouro e uma placa em forma de tampa de baú. Alguém pintou "VIVEIRO" torto.'); await say('* "Os bichos que o senhor não leva ficam aqui, chefe. Ninguém fica sem casa nessa vila. Nem bicho."'); await say('[O baú leva ' + MAX_BAU7 + ' dentro. O resto mora aqui: ' + capViveiro7() + ' vagas. Engolir com o baú cheio manda o novo direto para cá.]', 'sis'); }
    return telaCriaturas7(true);
  }
  return _vu7.apply(this, arguments);
}; }
// atalhos antigos que guardaram a tela velha do inventário vivo
if (typeof SEDE_SUB3 !== 'undefined' && SEDE_SUB3 && SEDE_SUB3.vivo) SEDE_SUB3.vivo.run = () => telaCriaturas7(false);
