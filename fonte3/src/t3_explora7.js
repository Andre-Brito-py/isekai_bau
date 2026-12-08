// ================= EXPEDIÇÃO DE VERDADE: um MAPA para explorar, com o DADO nas situações =================
// Pedido do usuário: "a primeira expedição são apenas textos; não pode criar um mapa de verdade para explorar? e quando
// chegar a um tronco, por exemplo, rolar o teste? ou seja, rolar o dado durante a exploração para certas situações".
// COMO É: cada ida gera uma TRILHA nova (60x15 casas, sorteada) da borda esquerda (o caminho de casa) até o ACAMPAMENTO
// inimigo na direita. O baú anda (setas), a Lume e a Rita (ou quem estiver na formação) vêm atrás.
//  - OBSTÁCULO no meio da trilha (carvalho caído / desabamento / ponte quebrada): Z rola o TESTE (o d20 da T3, com escolha
//    de quem tenta). Passou: abre o atalho e às vezes dá material. Falhou: o barulho ACORDA a patrulha do desvio, que vem
//    correndo. Dá sempre para dar a VOLTA pelo desvio (onde a patrulha mora).
//  - PATRULHAS andam de lá para cá; se te veem, correm atrás ("!"). Encostou = luta (na grade, como sempre). De noite elas
//    enxergam menos (o escuro é de verdade, só a luz em volta do baú), mas são mais.
//  - LUGARES para examinar (Z): colmeia, toca, veio de ferro, acampamento abandonado, mercador, carroça tombada... cada um
//    com o seu teste; e um BRILHO escondido fora da trilha (Percepção) com um bauzinho dentro.
//  - O ACAMPAMENTO no fim é a luta grande de sempre (e dá o material da expedição). Voltar pela borda esquerda encerra a
//    ida mais cedo: o que já foi juntado vem junto.
// Tempo: uma ida inteira continua custando 3 h (voltar cedo, 2 h). Todos os bônus antigos (Oficina, relógio, Vão) valem.

const EXW7 = 60, EXH7 = 15, TS7 = 16;
const EXP_DEF7 = {
  bosque: { chao: ['#3e6e34', '#467a3a', '#3a6630'], trilha: '#8a6a44', solido: 'arvore', densa: 0.62, perto: 0.12,
    patrulhas: [['javali', 'cao'], ['cao', 'cao'], ['javali', 'javali']], obst: 'carvalho', spots: ['colmeia', 'toca', 'cogumelo'] },
  pedreira: { chao: ['#6e665c', '#7a7266', '#665e54'], trilha: '#9a8e7a', solido: 'rocha', densa: 0.58, perto: 0.1,
    patrulhas: [['cacador', 'besteiro'], ['javali', 'cao'], ['besteiro', 'cao']], obst: 'desabamento', spots: ['veio', 'abandonado', 'eco'] },
  estrada: { chao: ['#4e7a3e', '#56843f', '#4a7238'], trilha: '#9a7a52', solido: 'arvore', densa: 0.3, perto: 0.04,
    patrulhas: [['cacador', 'cao'], ['besteiro', 'cao'], ['cacador', 'besteiro']], obst: 'ponte', spots: ['mercador', 'carroca', 'marco'] }
};
let EX7 = null;

// ---------- gerar a trilha ----------
function gerarExp7(k, seed) {
  let s = seed >>> 0; const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296), ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));
  const D = EXP_DEF7[k], T = Array.from({ length: EXH7 }, () => Array(EXW7).fill('g'));
  // a trilha: um passeio que sobe e desce, 2 casas de largura
  const py = []; let y = 7; for (let x = 0; x < EXW7; x++) { if (x % 3 === 0 && x > 2 && x < EXW7 - 6) y = Math.max(4, Math.min(9, y + ri(-1, 1))); py.push(y); }
  const ehTrilha = new Set(); const marca = (x, yy) => { if (x >= 0 && x < EXW7 && yy >= 0 && yy < EXH7) { T[yy][x] = 'p'; ehTrilha.add(x + ',' + yy); } };
  for (let x = 0; x < EXW7; x++) { marca(x, py[x]); marca(x, py[x] + 1); if (x > 0 && py[x] !== py[x - 1]) { marca(x, py[x - 1]); marca(x, py[x - 1] + 1); } }
  // clareiras
  const clareiras = [[ri(9, 12), 0], [ri(30, 34), 0], [ri(43, 47), 0]].map(([cx]) => { const cy = py[cx] + (rnd() < 0.5 ? -3 : 4); return [cx, Math.max(2, Math.min(EXH7 - 3, cy))]; });
  // o acampamento no fim
  for (let x = EXW7 - 7; x < EXW7; x++) for (let yy = 3; yy < 12; yy++) T[yy][x] = 'p';
  // o que é sólido (árvore/rocha), menos na trilha e nas clareiras
  for (let yy = 0; yy < EXH7; yy++) for (let x = 0; x < EXW7; x++) {
    if (T[yy][x] === 'p') continue; const dT = Math.min(...[-2, -1, 1, 2].map(d => ehTrilha.has(x + ',' + (yy + d)) ? Math.abs(d) : 9)), naCl = clareiras.some(([cx, cy]) => Math.hypot(cx - x, (cy - yy) * 1.3) < 2.6);
    if (naCl) continue; const pr = dT <= 1 ? D.perto : dT <= 2 ? D.densa * 0.6 : D.densa; if (rnd() < pr || yy === 0 || yy === EXH7 - 1) T[yy][x] = 's';
  }
  for (const [cx, cy] of clareiras) for (let yy = cy - 1; yy <= cy + 1; yy++) for (let x = cx - 1; x <= cx + 1; x++) if (T[yy] && T[yy][x] === 's') T[yy][x] = 'g';
  // ligar cada clareira à trilha (um caminhozinho)
  for (const [cx, cy] of clareiras) { const ty = py[cx], d = Math.sign(ty - cy); for (let yy = cy; yy !== ty; yy += d) if (T[yy][cx] === 's') T[yy][cx] = 'g'; }
  // O OBSTÁCULO e o DESVIO (com patrulha): a coluna ox fica fechada, menos o desvio e o próprio obstáculo
  const ox = ri(20, 25), oy = py[ox], cima = oy >= 6, dy = cima ? oy - 3 : oy + 4;
  for (let yy = 0; yy < EXH7; yy++) T[yy][ox] = k === 'estrada' ? 'w' : 's';
  for (let x = ox - 4; x <= ox + 4; x++) T[dy][x] = 'p';
  for (const xx of [ox - 4, ox + 4]) { const a = Math.min(dy, py[xx]), b = Math.max(dy, py[xx] + 1); for (let yy = a; yy <= b; yy++) T[yy][xx] = 'p'; }
  if (k === 'estrada') { T[dy][ox] = 'v'; for (let yy = 0; yy < EXH7; yy++) for (const xx of [ox - 1, ox + 1]) if (T[yy][xx] === 's') T[yy][xx] = 'g'; }   // o vau raso no desvio; o rio inteiro
  else T[dy][ox] = 'p';
  const objs = [];
  objs.push({ tipo: 'obst', k: D.obst, x: ox, y: oy, h: 2, ativo: true });
  T[oy][ox] = 'o'; T[oy + 1][ox] = 'o';
  // lugares para examinar, um em cada clareira
  clareiras.forEach(([cx, cy], i) => objs.push({ tipo: 'spot', k: D.spots[i % D.spots.length], x: cx, y: cy, ativo: true }));
  // o brilho escondido: numa clareira longe
  { const [cx, cy] = clareiras[1]; objs.push({ tipo: 'brilho', k: 'brilho', x: cx + 1, y: cy + (cy < py[cx] ? -1 : 1), ativo: true }); if (T[objs[objs.length - 1].y][cx + 1] === 's') T[objs[objs.length - 1].y][cx + 1] = 'g'; }
  // o acampamento
  objs.push({ tipo: 'camp', k: 'camp', x: EXW7 - 4, y: 7, ativo: true });
  // patrulhas: uma no desvio, uma no meio da trilha, uma perto do fim (de noite, mais uma)
  const noite = ['noite', 'madrugada'].includes(fase3()), pats = [];
  pats.push({ ids: D.patrulhas[0], x: (ox - 2) * TS7 + 8, y: dy * TS7 + 12, ax: (ox - 3) * TS7 + 8, bx: (ox + 3) * TS7 + 8, eixo: 'x', dorme: true });
  { const xx = ri(36, 40); pats.push({ ids: D.patrulhas[1], x: xx * TS7 + 8, y: py[xx] * TS7 + 20, ax: (xx - 4) * TS7, bx: (xx + 4) * TS7, eixo: 'x' }); }
  if (noite || rnd() < 0.5) { const xx = ri(48, 51); pats.push({ ids: D.patrulhas[2], x: xx * TS7 + 8, y: py[xx] * TS7 + 20, ax: (xx - 3) * TS7, bx: (xx + 3) * TS7, eixo: 'x' }); }
  for (const p of pats) Object.assign(p, { vx: 0.45, dir: 1, viu: false, ativo: true, t: 0 });
  return { k, T, py, objs, pats, ox, dy, seed };
}
const solido7 = (M, x, y) => { if (x < 0) return false; if (x >= EXW7 || y < 0 || y >= EXH7) return true; const c = M.T[y][x]; return c === 's' || c === 'w' || c === 'o'; };

// ---------- desenho do chão (uma vez por trilha) ----------
function chaoExp7(M) {
  const D = EXP_DEF7[M.k], c = mk(EXW7 * TS7, EXH7 * TS7), x = c.getContext('2d'); let s = M.seed; const r = () => ((s = (s * 1103515245 + 12345) >>> 0) / 4294967296);
  for (let j = 0; j < EXH7; j++) for (let i = 0; i < EXW7; i++) {
    const t = M.T[j][i], X = i * TS7, Y = j * TS7;
    x.fillStyle = D.chao[(i * 7 + j * 3) % 3]; x.fillRect(X, Y, TS7, TS7);
    for (let n = 0; n < 5; n++) { x.fillStyle = r() < 0.5 ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.06)'; x.fillRect(X + Math.floor(r() * 15), Y + Math.floor(r() * 15), 2, 1); }
    if (t === 'p' || t === 'o') { x.fillStyle = D.trilha; x.fillRect(X, Y, TS7, TS7); for (let n = 0; n < 4; n++) { x.fillStyle = 'rgba(60,40,20,0.25)'; x.fillRect(X + Math.floor(r() * 14), Y + Math.floor(r() * 14), 2, 2); } }
    if (t === 'w' || t === 'v') { x.fillStyle = t === 'v' ? '#5a8ab8' : '#2e5a8a'; x.fillRect(X, Y, TS7, TS7); x.fillStyle = 'rgba(180,220,255,0.35)'; x.fillRect(X + 2 + (j % 3) * 3, Y + 5, 5, 1); x.fillRect(X + 7, Y + 11, 4, 1); if (t === 'v') { x.fillStyle = '#8a8478'; x.fillRect(X + 3, Y + 4, 3, 3); x.fillRect(X + 9, Y + 9, 4, 3); } }
    if (t === 'g' && M.k !== 'pedreira' && r() < 0.06) { x.fillStyle = ['#ff9ac0', '#ffe060', '#ffffff'][Math.floor(r() * 3)]; x.fillRect(X + 6, Y + 7, 2, 2); }
  }
  // o sólido por cima, linha a linha (o de baixo cobre o de cima)
  for (let j = 0; j < EXH7; j++) for (let i = 0; i < EXW7; i++) { if (M.T[j][i] !== 's') continue; const X = i * TS7, Y = j * TS7;
    if (D.solido === 'arvore') x.drawImage(vmArvore((i * 13 + j * 7) % 3), X - 3, Y + TS7 - 30);
    else { const P = pedraArt((i + j) % 3); x.drawImage(P, X - 2, Y + TS7 - 15, 20, 17); x.fillStyle = 'rgba(0,0,0,0.18)'; x.fillRect(X, Y + TS7 - 2, TS7, 2); } }
  // tendas do acampamento
  for (const [tx, ty, cor] of [[EXW7 - 6, 4, '#8a5a3a'], [EXW7 - 3, 4, '#6a6a7a'], [EXW7 - 6, 9, '#7a4a3a']]) { const X = tx * TS7, Y = ty * TS7; x.fillStyle = cor; x.beginPath(); x.moveTo(X, Y + 22); x.lineTo(X + 14, Y - 4); x.lineTo(X + 28, Y + 22); x.fill(); x.fillStyle = '#1a1010'; x.beginPath(); x.moveTo(X + 10, Y + 22); x.lineTo(X + 14, Y + 10); x.lineTo(X + 18, Y + 22); x.fill(); }
  return c;
}
// ---------- desenho dos objetos ----------
function desenhaObj7(o, X, Y, t) {
  if (!o.ativo && o.tipo !== 'obst') return;
  if (o.tipo === 'obst') {
    if (o.k === 'carvalho') { if (o.ativo) { bx.fillStyle = '#5a3a20'; bx.fillRect(X - 6, Y + 2, 28, 26); bx.fillStyle = '#7a5030'; bx.fillRect(X - 5, Y + 3, 26, 9); bx.fillRect(X - 5, Y + 16, 26, 9); bx.fillStyle = '#c8a070'; bx.fillRect(X + 18, Y + 4, 4, 7); bx.fillRect(X + 18, Y + 17, 4, 7); bx.fillStyle = '#3a6a2a'; bx.fillRect(X - 9, Y, 6, 8); } else { bx.fillStyle = '#7a5030'; bx.fillRect(X + 2, Y + 20, 12, 6); bx.fillStyle = '#c8a070'; bx.fillRect(X + 3, Y + 20, 10, 2); } }
    if (o.k === 'desabamento' && o.ativo) { for (let i = 0; i < 6; i++) { const P = pedraArt(i % 3); bx.drawImage(P, X - 4 + (i % 3) * 8, Y + Math.floor(i / 3) * 12 + 2, 16, 14); } }
    if (o.k === 'ponte') { bx.fillStyle = '#6a4428'; if (o.ativo) { bx.fillRect(X, Y + 4, 16, 3); bx.fillRect(X + 2, Y + 22, 4, 3); bx.fillRect(X + 11, Y + 14, 4, 3); } else { for (let i = 0; i < 8; i++) bx.fillRect(X - 1, Y + 1 + i * 4, 18, 3); bx.fillStyle = '#4a2a18'; bx.fillRect(X - 1, Y, 1, 32); bx.fillRect(X + 16, Y, 1, 32); } }
    return;
  }
  const b = Math.round(Math.sin(t * 0.08 + o.x) * 1);
  if (o.tipo === 'brilho') { if (!o.visto && !EX7.revela) return; const a = 0.5 + 0.5 * Math.sin(t * 0.15); bx.globalAlpha = a; bx.fillStyle = '#fff6c0'; bx.fillRect(X + 7, Y + 4, 2, 8); bx.fillRect(X + 4, Y + 7, 8, 2); bx.globalAlpha = 1; return; }
  if (o.tipo === 'camp') { const fx = X, fy = Y + 8; bx.fillStyle = '#3a2a1a'; bx.fillRect(fx - 4, fy + 6, 24, 3); for (let i = 0; i < 3; i++) { bx.fillStyle = ['#ff5a20', '#ffa030', '#ffe080'][i]; const h = 8 - i * 2 + Math.round(Math.sin(t * 0.3 + i) * 2); bx.fillRect(fx + 4 + i * 3, fy + 6 - h, 4 - i, h); } luz3(fx + 8, fy, 34, '#ffb060', 0.25); bx.fillStyle = '#8a2a2a'; bx.fillRect(fx + 26, fy - 22, 1, 22); bx.fillRect(fx + 27, fy - 22, 8, 5); return; }
  // lugares: um desenho pequeno + um ponto de interrogação flutuando
  const ic = { colmeia: () => { bx.fillStyle = '#5a3a20'; bx.fillRect(X + 4, Y - 6, 8, 20); bx.fillStyle = '#e8b040'; bx.fillRect(X + 3, Y + 2, 10, 7); bx.fillStyle = '#c88a20'; bx.fillRect(X + 3, Y + 4, 10, 1); bx.fillRect(X + 3, Y + 7, 10, 1); bx.fillStyle = '#ffe060'; bx.fillRect(X + 12 + (t >> 3) % 4, Y - 2 + (t >> 4) % 3, 1, 1); },
    toca: () => { bx.fillStyle = '#5a4030'; bx.beginPath(); bx.ellipse(X + 8, Y + 10, 9, 6, 0, 0, 7); bx.fill(); bx.fillStyle = '#1a1010'; bx.beginPath(); bx.ellipse(X + 8, Y + 11, 5, 4, 0, 0, 7); bx.fill(); bx.fillStyle = '#a8805a'; bx.fillRect(X + 13, Y + 13, 5, 2); },
    cogumelo: () => { for (const [a, c] of [[2, '#c84a4a'], [8, '#e86a5a'], [12, '#c84a4a']]) { bx.fillStyle = '#e8e0d0'; bx.fillRect(X + a + 1, Y + 9, 2, 5); bx.fillStyle = c; bx.fillRect(X + a - 1, Y + 6, 6, 3); bx.fillStyle = '#ffffff'; bx.fillRect(X + a, Y + 6, 1, 1); } },
    veio: () => { const P = pedraArt(1); bx.drawImage(P, X - 2, Y, 20, 16); bx.fillStyle = '#4a5a7a'; bx.fillRect(X + 4, Y + 5, 8, 2); bx.fillStyle = '#c8d8f0'; bx.fillRect(X + 6 + (t >> 4) % 4, Y + 5, 1, 1); },
    abandonado: () => { bx.fillStyle = '#7a6a5a'; bx.beginPath(); bx.moveTo(X - 2, Y + 14); bx.lineTo(X + 8, Y - 2); bx.lineTo(X + 18, Y + 14); bx.fill(); bx.fillStyle = '#3a2a1a'; bx.fillRect(X + 2, Y + 13, 12, 2); bx.fillStyle = '#e8e0c8'; bx.fillRect(X + 12, Y + 10, 5, 4); },
    eco: () => { bx.fillStyle = '#2a2420'; bx.beginPath(); bx.ellipse(X + 8, Y + 8, 9, 8, 0, 0, 7); bx.fill(); bx.fillStyle = 'rgba(200,190,255,' + (0.2 + 0.2 * Math.sin(t * 0.07)) + ')'; bx.fillRect(X + 6, Y + 6, 4, 4); },
    mercador: () => { bx.fillStyle = '#7a5030'; bx.fillRect(X - 4, Y + 4, 24, 9); bx.fillStyle = '#e8e0c8'; bx.beginPath(); bx.ellipse(X + 8, Y + 4, 12, 7, 0, Math.PI, 0); bx.fill(); for (const wx of [X, X + 16]) { bx.fillStyle = '#1a1a1e'; bx.beginPath(); bx.arc(wx, Y + 14, 3, 0, 7); bx.fill(); } },
    carroca: () => { bx.save(); bx.translate(X + 8, Y + 8); bx.rotate(0.5); bx.fillStyle = '#6a4428'; bx.fillRect(-10, -5, 20, 9); bx.restore(); bx.fillStyle = '#1a1a1e'; bx.beginPath(); bx.arc(X + 14, Y + 2, 4, 0, 7); bx.fill(); bx.fillStyle = '#a8a8b0'; bx.fillRect(X - 2, Y + 12, 4, 3); bx.fillStyle = '#c8945a'; bx.fillRect(X + 4, Y + 13, 5, 2); },
    marco: () => { bx.fillStyle = '#8a8478'; bx.fillRect(X + 4, Y - 4, 8, 18); bx.fillStyle = '#6a6458'; bx.fillRect(X + 4, Y - 4, 8, 2); bx.fillStyle = '#ffd890'; bx.fillRect(X + 7, Y + 2, 2, 5); } };
  (ic[o.k] || ic.marco)();
  if (o.ativo) { bx.fillStyle = '#ffd890'; bx.fillRect(X + 7, Y - 14 + b, 3, 1); bx.fillRect(X + 9, Y - 13 + b, 1, 2); bx.fillRect(X + 8, Y - 11 + b, 1, 1); bx.fillRect(X + 8, Y - 9 + b, 1, 1); }
}
function sprPat7(p, t) { const b = INIM3[p.ids[0]] || {}; try { return b.spr ? b.spr(t, '') : caoMansoArt(Math.floor(t / 10)); } catch (e) { return null; } }
function sprSeg7(id, t, dir, anda) {
  const pu = { dir, andando: anda, st: {}, lado: 'p' };
  try { if (id === 'lume') return meia(sprLume3(anda ? t : 0, '', pu)); if (id === 'rita') return meia(sprRita3(anda ? t : 0)); if (id === 'tiago') return meia(sprTiago3(anda ? t : 0)); } catch (e) { } return null;
}

// ---------- atualizar ----------
function atualizaExp7() {
  const E = EX7; if (!E) return; E.t++;
  for (const p of E.M.pats) { if (!p.ativo) continue; p.t++;
    const dx = E.px - p.x, dy = E.py - p.y, d = Math.hypot(dx, dy), noite = E.noite, alcance = noite ? 52 : 72;
    if (p.dorme) { if (p.viu || d < 22) { p.dorme = false; p.viu = true; sfx('blip', 300); } else continue; }   // a do desvio dorme: só o barulho (teste falho) ou chegar colado acorda
    if (!E.ocup && (p.viu || (d < alcance && !E.escondido))) { if (!p.viu) { p.viu = true; sfx('blip', 300); } const v = p.vx * (noite ? 2.3 : 2.1); if (d > 1) { const nx = p.x + dx / d * v, ny = p.y + dy / d * v; if (!solido7(E.M, Math.floor(nx / TS7), Math.floor((ny - 2) / TS7))) { p.x = nx; p.y = ny; } else if (!solido7(E.M, Math.floor(nx / TS7), Math.floor((p.y - 2) / TS7))) p.x = nx; else if (!solido7(E.M, Math.floor(p.x / TS7), Math.floor((ny - 2) / TS7))) p.y = ny; } p.dir = Math.sign(dx) || p.dir; if (d > 150) p.viu = false; }
    else if (!E.ocup) { p.x += p.vx * p.dir; if (p.x < p.ax || p.x > p.bx) { p.dir *= -1; p.x = Math.max(p.ax, Math.min(p.bx, p.x)); } }
    if (!E.ocup && d < 13) { E.acao = { tipo: 'luta', p }; } }
  if (E.ocup || UI.top()) { E.anda = false; return; }
  let dx = (KEYS.right ? 1 : 0) - (KEYS.left ? 1 : 0), dy = (KEYS.down ? 1 : 0) - (KEYS.up ? 1 : 0);
  E.anda = !!(dx || dy);
  if (E.anda) { E.dir = dx ? [dx, 0] : [0, dy]; E.passo++;
    const v = 1.25, nx = E.px + dx * v, ny = E.py + dy * v, ok = (x, y) => { for (const [ax, ay] of [[-5, -3], [5, -3], [-5, 0], [5, 0]]) if (solido7(E.M, Math.floor((x + ax) / TS7), Math.floor((y + ay) / TS7))) return false; return true; };
    if (ok(nx, E.py)) E.px = nx; if (ok(E.px, ny)) E.py = ny;
    E.trilha.unshift([E.px, E.py, E.dir.slice(), true]); if (E.trilha.length > 60) E.trilha.pop();
    if (E.px < 4) { E.px = 6; E.acao = { tipo: 'sair' }; }
  } else if (E.trilha.length) E.trilha[0][3] = false;
  // o brilho: só aparece quando você chega perto (ou se alguém já contou onde está)
  for (const o of E.M.objs) if (o.tipo === 'brilho' && !o.visto && Math.hypot(o.x * TS7 + 8 - E.px, o.y * TS7 + 8 - E.py) < 40) { o.visto = true; sfx('blipTri', 1700); }
  // o acampamento: entrar nele é a luta grande
  const camp = E.M.objs.find(o => o.tipo === 'camp'); if (camp.ativo && E.px > (EXW7 - 8) * TS7) E.acao = { tipo: 'camp', o: camp };
  if (btnp('a')) { const o = alvoExp7(); if (o) E.acao = { tipo: 'obj', o }; }
  if (btnp('b') || btnp('menu')) E.acao = { tipo: 'menu' };
}
function alvoExp7() {
  const E = EX7, fx = E.px + E.dir[0] * 12, fy = E.py - 4 + E.dir[1] * 12; let best = null, bd = 22;
  for (const o of E.M.objs) { if (!o.ativo || o.tipo === 'camp' || (o.tipo === 'brilho' && !o.visto && !E.revela)) continue; const cx = o.x * TS7 + 8, cy = o.y * TS7 + (o.h ? 16 : 8), d = Math.min(Math.hypot(cx - fx, cy - fy), Math.hypot(cx - E.px, cy - E.py) + 4); if (d < bd) { bd = d; best = o; } }
  return best;
}
const NOME_OBJ7 = { carvalho: 'o carvalho caído', desabamento: 'as pedras desabadas', ponte: 'a ponte quebrada', colmeia: 'a colmeia', toca: 'a toca', cogumelo: 'os cogumelos', veio: 'o veio escuro', abandonado: 'o acampamento abandonado', eco: 'a fenda', mercador: 'o mercador', carroca: 'a carroça tombada', marco: 'o marco de pedra', brilho: 'o brilho' };

// ---------- desenhar ----------
function desenhaExp7(t) {
  const E = EX7; if (!E) return; const MW = EXW7 * TS7, MH = EXH7 * TS7;
  const cx = MW <= W ? -(W - MW) / 2 : Math.max(0, Math.min(MW - W, E.px - W / 2)), cy = MH <= H ? -(H - MH) / 2 : Math.max(0, Math.min(MH - H, E.py - H / 2));
  bx.fillStyle = '#0a0a10'; bx.fillRect(0, 0, W, H);
  bx.drawImage(E.chao, Math.round(-cx), Math.round(-cy));
  // água viva
  if (E.M.k === 'estrada') for (let j = 0; j < EXH7; j++) { const c = E.M.T[j][E.M.ox]; if (c !== 'w') continue; const X = E.M.ox * TS7 - cx, Y = j * TS7 - cy; bx.fillStyle = 'rgba(200,230,255,0.5)'; bx.fillRect(Math.round(X + ((t >> 2) + j * 5) % 14), Math.round(Y + 8), 2, 1); }
  const D = [];
  for (const o of E.M.objs) D.push({ y: o.y * TS7 + (o.h ? 30 : 14), d: () => desenhaObj7(o, Math.round(o.x * TS7 - cx), Math.round(o.y * TS7 - cy), t) });
  for (const p of E.M.pats) if (p.ativo) D.push({ y: p.y, d: () => { const c = meia(sprPat7(p, t)); if (!c) return; const sx = Math.round(p.x - cx), sy = Math.round(p.y - cy), esq = c._esq === true, flip = esq ? p.dir > 0 : p.dir < 0;
    bx.fillStyle = 'rgba(0,0,0,0.28)'; bx.beginPath(); bx.ellipse(sx, sy, c.width / 3, 2, 0, 0, 7); bx.fill(); bx.save(); if (flip) { bx.translate(sx, 0); bx.scale(-1, 1); bx.translate(-sx, 0); } bx.drawImage(c, sx - Math.round(c.width / 2), sy - c.height + 2); bx.restore();
    if (p.ids.length > 1) { bx.fillStyle = '#ff7a6a'; for (let i = 0; i < p.ids.length; i++) bx.fillRect(sx - p.ids.length * 2 + i * 4, sy + 3, 3, 2); }
    if (p.dorme) { const zz = Math.floor(t / 20) % 3; txt('z', sx + 4 + zz * 3, sy - c.height - 4 - zz * 4, { col: '#c8d8ff', alpha: 0.8 }); }
    if (p.viu) { const by = sy - c.height - 8 + Math.round(Math.sin(t * 0.3)); bx.fillStyle = '#ff4a3a'; bx.fillRect(sx - 1, by, 3, 6); bx.fillRect(sx - 1, by + 7, 3, 2); } } });
  // quem vem atrás
  E.seg.forEach((id, i) => { const q = E.trilha[Math.min(E.trilha.length - 1, 14 + i * 14)]; if (!q) return; D.push({ y: q[1] - 0.5, d: () => { const c = sprSeg7(id, t + i * 9, q[2], q[3] && E.anda); if (!c) return; const sx = Math.round(q[0] - cx), sy = Math.round(q[1] - cy), esq = c._esq === true, flip = q[2][0] && (esq ? q[2][0] > 0 : q[2][0] < 0); bx.fillStyle = 'rgba(0,0,0,0.25)'; bx.beginPath(); bx.ellipse(sx, sy, c.width / 3, 2, 0, 0, 7); bx.fill(); bx.save(); if (flip) { bx.translate(sx, 0); bx.scale(-1, 1); bx.translate(-sx, 0); } bx.drawImage(c, sx - Math.round(c.width / 2), sy - c.height + 2 + (E.anda ? (Math.floor(t / 6) % 2) : 0)); bx.restore(); } }); });
  // você
  D.push({ y: E.py, d: () => { const pu = { dir: E.dir, andando: E.anda, st: {}, lado: 'p', humano: false }, c0 = sprBau3(E.passo, '', pu), c = meia(c0); if (!c) return; if (c0 && c0._esq !== undefined) c._esq = c0._esq;
    const sx = Math.round(E.px - cx), sy = Math.round(E.py - cy), esq = c._esq === true, flip = E.dir[0] && (esq ? E.dir[0] > 0 : E.dir[0] < 0);
    bx.fillStyle = 'rgba(0,0,0,0.3)'; bx.beginPath(); bx.ellipse(sx, sy, c.width / 3, 2, 0, 0, 7); bx.fill(); bx.save(); if (flip) { bx.translate(sx, 0); bx.scale(-1, 1); bx.translate(-sx, 0); } bx.drawImage(c, sx - Math.round(c.width / 2), sy - c.height + 2); bx.restore(); } });
  D.sort((a, b) => a.y - b.y); for (const q of D) q.d();
  // a noite de verdade: só a luz em volta do baú (e a fogueira do acampamento)
  if (E.noite) { const C = E.escuro || (E.escuro = mk(W, H)); if (C.width !== W) { C.width = W; } const c = C.getContext('2d'); c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, W, H); c.fillStyle = 'rgba(4,4,16,0.82)'; c.fillRect(0, 0, W, H); c.globalCompositeOperation = 'destination-out';
    const furo = (x, y, r) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.6, 'rgba(0,0,0,0.85)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };
    furo(E.px - cx, E.py - 8 - cy, 58 + Math.sin(t * 0.05) * 2); const camp = E.M.objs.find(o => o.tipo === 'camp'); furo(camp.x * TS7 + 8 - cx, camp.y * TS7 + 8 - cy, 60); bx.drawImage(C, 0, 0); }
  // HUD: onde, hora, o que já juntou; embaixo, a dica
  const nome = EXPED3[E.M.k].nm + (W >= 330 ? ' · ' + horaFmt3() : ''), nw = lineW(rich(nome)) + 10; bx.fillStyle = 'rgba(10,8,20,0.75)'; bx.fillRect(4, 4, nw, 13); txt(nome, 9, 5, { col: '#f0e8d0' });
  const gs = Object.entries(E.ganho).filter(([, n]) => n > 0); let gx = W - 4; for (const [m, n] of gs.reverse()) { const s = (W >= 330 ? MAT3[m].nm : MAT3[m].nm.slice(0, 3)) + ' +' + n, w = lineW(rich(s)) + 14; gx -= w + 2; if (gx < nw + 10) break; bx.fillStyle = 'rgba(10,8,20,0.75)'; bx.fillRect(gx, 4, w, 13); bx.fillStyle = MAT3[m].cor; bx.fillRect(gx + 4, 8, 5, 5); txt(s, gx + 12, 5, { col: '#e8e0f0' }); }
  if (E.ocup || UI.top()) return;
  const a = alvoExp7(), cps = E.M.pats.filter(p => p.ativo && p.viu).length;
  const dica = cabe7(a ? 'Z: examinar ' + (NOME_OBJ7[a.k] || '') + '   X: voltar' : cps ? 'Uma patrulha viu você!' : 'Setas: andar   X: voltar ao vale', W - 20), dw = lineW(rich(dica)) + 10;
  bx.fillStyle = cps && !a ? 'rgba(60,10,10,0.8)' : 'rgba(10,8,20,0.75)'; bx.fillRect(Math.round(W / 2 - dw / 2), H - 16, dw, 13); txt(dica, Math.round(W / 2 - dw / 2) + 5, H - 15, { col: a ? '#ffe8a0' : cps ? '#ffb0a0' : '#c8c0d8' });
}

// ---------- os eventos (o DADO) ----------
async function eventoObj7(o) {
  const E = EX7, add = (m, n) => { E.ganho[m] = (E.ganho[m] || 0) + n; }, torre = temPred3('torre'), cobre = n => { G.cobres3 = (G.cobres3 || 0) + n; };
  const acorda = async () => { const p = E.M.pats.find(q => q.ativo && q.dorme) || E.M.pats.find(q => q.ativo); if (p) { p.viu = true; p.dorme = false; await say('* O barulho corre pela trilha. Alguma coisa responde lá do desvio, e vem vindo.'); } };
  const k = o.k; let r;
  if (k === 'carvalho') {
    r = await escolhaD20('* Um carvalho caído atravessa a trilha inteira. Por baixo não passa ninguém. Por cima... talvez.', [
      { curto: 'Erguer o carvalho', txt: 'Erguer na força e passar por baixo.', teste: { pericia: 'atletismo', cd: 13, so: ['bau', 'rita'] } },
      { curto: 'Pular por cima', txt: 'Subir pelos galhos e pular do outro lado.', teste: { pericia: 'acrobacia', cd: 12 } },
      { curto: 'Engolir o tronco', txt: 'Engolir o tronco inteiro. Baú é baú.', teste: { pericia: 'vigor', cd: 15, so: ['bau'] } },
      { curto: 'Dar a volta', txt: '(Deixar como está e pegar o desvio.)' }], 'n');
    if (r.r && r.r.ok) { o.ativo = false; E.M.T[o.y][o.x] = 'p'; E.M.T[o.y + 1][o.x] = 'p'; if (r.i !== 1) add('madeira', r.r.crit ? 4 : 2); await say(r.i === 2 ? '* O tronco desce. Gosto de serragem e de cupim indignado. Lá dentro, uma voz arquiva: "viga, 1".' : r.i === 0 ? '* O carvalho sobe, range e rola para o lado. A trilha está aberta, e a madeira vai junto.' : '* Um pulo, um galho que estala no último segundo, e todo mundo do outro lado. O carvalho fica, mas agora tem um caminho por cima dele.'); }
    else if (r.r) { await say('* O carvalho não se mexe. Mas alguém, longe, ouviu o esforço.'); await acorda(); }
  } else if (k === 'desabamento') {
    r = await escolhaD20('* O corredor da pedreira desabou. Pedras do tamanho de você fecham a passagem.', [
      { curto: 'Afastar as pedras', txt: 'Rolar as pedras uma por uma.', teste: { pericia: 'atletismo', cd: 14, so: ['bau', 'rita'] } },
      { curto: 'Dobrar o espaço', txt: 'Dobrar o espaço por cima das pedras, como no Vão.', teste: { pericia: 'arcanismo', cd: 13, so: ['bau'] } },
      { curto: 'Achar a fresta', txt: 'Procurar uma fresta por onde dê para passar.', teste: { pericia: 'percepcao', cd: 15, vant: torre } },
      { curto: 'Dar a volta', txt: '(Pegar o desvio.)' }], 'n');
    if (r.r && r.r.ok) { o.ativo = false; E.M.T[o.y][o.x] = 'p'; E.M.T[o.y + 1][o.x] = 'p'; if (r.i === 0) add('pedra', r.r.crit ? 4 : 2); await say(r.i === 1 ? '* O ar dobra. Do lado de lá, o grupo inteiro, meio tonto. A Rita jura que nunca mais.' : r.i === 0 ? '* Uma, duas, dez pedras. A passagem abre. E pedra boa é pedra que vai para casa.' : '* Uma fresta, baixa e torta. Dá. Por pouco, mas dá.'); }
    else if (r.r) { await say('* Uma pedra cai lá de cima e o estrondo ecoa pela pedreira inteira.'); await acorda(); }
  } else if (k === 'ponte') {
    r = await escolhaD20('* A ponte sobre o rio está quebrada no meio. Sobraram umas tábuas soltas e a viga de baixo.', [
      { curto: 'Tábua em tábua', txt: 'Atravessar pulando de tábua em tábua.', teste: { pericia: 'acrobacia', cd: 13 } },
      { curto: 'Segurar a viga', txt: 'Segurar a viga para os outros passarem e consertar o vão.', teste: { pericia: 'atletismo', cd: 14, so: ['bau', 'rita'] } },
      { curto: 'Pelo vau', txt: '(Descer até o vau raso, no desvio.)' }], 'n');
    if (r.r && r.r.ok) { o.ativo = false; E.M.T[o.y][o.x] = 'p'; E.M.T[o.y + 1][o.x] = 'p'; await say(r.i === 1 ? '* A viga aguenta, você aguenta, e a ponte fica de pé de novo. Os próximos viajantes nem vão saber de quem agradecer.' : '* Tábua, tábua, quase, tábua. Do outro lado. A Lume aplaude. A Rita finge que não estava com medo.'); }
    else if (r.r) { G.hora3 = hora3() + 20; await say('* SPLASH. Vocês saem do rio vinte minutos depois, encharcados e fazendo barulho de bota molhada.'); await acorda(); }
  } else if (k === 'colmeia') {
    r = await escolhaD20('* Uma colmeia num tronco oco. Um favo inteiro pingando mel.', [
      { curto: 'Pegar devagar', txt: 'Pegar o favo sem acordar as abelhas.', teste: { pericia: 'furtividade', cd: 13 } },
      { curto: 'Deixar', txt: '(Deixar as abelhas em paz.)' }], 'n');
    if (r.r && r.r.ok) { o.ativo = false; cobre(r.r.crit ? 40 : 20); await say('* Mel de bosque. No vale isso vira cobre: ' + (r.r.crit ? 40 : 20) + '. E a Lume já roubou um pedaço.'); }
    else if (r.r) { o.ativo = false; G.hora3 = hora3() + 15; await say('* ZZZZ. O grupo corre bosque adentro, cada um para um lado. Ninguém admite que gritou.'); await acorda(); }
  } else if (k === 'toca') {
    r = await escolhaD20('* Uma toca grande. Na entrada, couro trocado de javali, como uma roupa velha esquecida.', [
      { curto: 'Olhar dentro', txt: 'Ver se tem mais couro lá dentro.', teste: { pericia: 'percepcao', cd: 12, vant: torre } },
      { curto: 'Só o da entrada', txt: '(Pegar o que está fora. Sem teste.)' }], 'n');
    if (r.r && r.r.ok) { o.ativo = false; add('couro', r.r.crit ? 3 : 2); await say('* Couro bom, enrolado com cuidado. Quem morava aqui era organizado.'); }
    else { o.ativo = false; add('couro', 1); if (r.r) await say('* Lá dentro, só escuro e um cheiro forte. O couro da entrada vai.'); else await say('* Couro da entrada: 1.'); }
  } else if (k === 'cogumelo') {
    r = await escolhaD20('* Cogumelos vermelhos com pintinhas brancas. A Lume já está com a mão estendida.', [
      { curto: 'Saber se presta', txt: 'Ler o cogumelo: comida ou veneno?', teste: { pericia: 'intuicao', cd: 12 } },
      { curto: 'Não mexer', txt: '(Puxar a mão da Lume.)' }], 'n');
    if (r.r && r.r.ok) { o.ativo = false; E.revela = true; await say('* Comida. E melhor: lá do alto da clareira, a Lume vê alguma coisa brilhando no mato. [Marquei no mapa.]'); }
    else if (r.r) { o.ativo = false; await say('* A Lume come um. Ela fica rindo sozinha por meia hora. Nada grave. Nada útil.'); G.hora3 = hora3() + 15; }
  } else if (k === 'veio' || k === 'mercador') {
    const g0 = JSON.stringify(E.ganho); await eventoExp3(k === 'veio' ? 'pedreira' : 'estrada', E.ganho); o.ativo = false; void g0;
  } else if (k === 'abandonado') {
    r = await escolhaD20('* Um acampamento abandonado às pressas. Uma panela ainda morna. Um papel dobrado embaixo de uma pedra.', [
      { curto: 'Ler o papel', txt: 'Entender o que estava escrito (e por que fugiram).', teste: { pericia: 'intuicao', cd: 12 } },
      { curto: 'Revirar tudo', txt: 'Procurar o que deixaram para trás.', teste: { pericia: 'percepcao', cd: 13, vant: torre } }], 'n');
    if (r.r && r.r.ok) { o.ativo = false; if (r.i === 0) { E.revela = true; await say('* Um mapa rabiscado da pedreira, com um X no meio do nada. [O X está marcado no mapa agora.]'); } else { add('ferro', r.r.crit ? 3 : 2); await say('* Ferramentas de ferro, enroladas num pano. Quem foge não leva ferramenta.'); } }
    else if (r.r) { o.ativo = false; await say('* O papel se desfaz na mão. A panela vira. Mais nada.'); }
  } else if (k === 'eco') {
    r = await escolhaD20('* Uma fenda na rocha. Lá de dentro, o próprio Vão parece responder quando você respira.', [
      { curto: 'Escutar o Vão', txt: 'Encostar a tampa e escutar.', teste: { pericia: 'arcanismo', cd: 14, so: ['bau'] } },
      { curto: 'Deixar', txt: '(Seguir.)' }], 'n');
    if (r.r && r.r.ok) { o.ativo = false; const g = (G.grim3 = G.grim3 || {}); g.tinta = (g.tinta || 0) + 1; await say('* O Vão devolve um fio de tinta azul, como quem devolve um troco. [+1 tinta para o Grimório.]'); }
    else if (r.r) { o.ativo = false; await say('* Só eco. Muito eco. Eco demais.'); await acorda(); }
  } else if (k === 'carroca') {
    r = await escolhaD20('* Uma carroça tombada na beira da estrada. Ninguém por perto. Carga espalhada.', [
      { curto: 'Desvirar', txt: 'Desvirar a carroça e ver o que sobrou embaixo.', teste: { pericia: 'atletismo', cd: 12, so: ['bau', 'rita'] } },
      { curto: 'Juntar o de fora', txt: '(Só o que está à vista.)' }], 'n');
    if (r.r && r.r.ok) { o.ativo = false; add('ferro', 1); add('couro', r.r.crit ? 3 : 2); cobre(15); await say('* Embaixo: ferro, couro e uma bolsinha com quinze cobres. Vocês deixam um bilhete pedindo desculpa. A Lume desenha um coração.'); }
    else { o.ativo = false; add('couro', 1); if (r.r) await say('* A carroça não vira. O que está à vista vai: um rolo de couro.'); else await say('* Um rolo de couro.'); }
  } else if (k === 'marco') {
    r = await escolhaD20('* Um marco de pedra antigo, com um sinal âmbar entalhado. Quase apagado.', [
      { curto: 'Ler o sinal', txt: 'Ler o que o sinal diz.', teste: { pericia: 'arcanismo', cd: 12 } }, { curto: 'Seguir', txt: '(Seguir viagem.)' }], 'n');
    if (r.r && r.r.ok) { o.ativo = false; E.revela = true; await say('* "Aqui se guarda o que se perdeu na estrada", e uma seta. [O lugar está marcado no mapa.]'); }
    else if (r.r) { o.ativo = false; await say('* O sinal é velho demais. Ou você é novo demais para ele.'); }
  } else if (k === 'brilho') {
    r = await escolhaD20('* Alguma coisa brilha debaixo das folhas. Um bauzinho de ferro, enterrado pela metade.', [
      { curto: 'Desenterrar', txt: 'Achar a borda e cavar.', teste: { pericia: 'percepcao', cd: 13, vant: torre || E.revela } },
      { curto: 'Arrombar', txt: 'Abrir na força.', teste: { pericia: 'atletismo', cd: 14 } }], 'n');
    if (r.r && r.r.ok) { o.ativo = false; const c = r.r.crit ? 60 : 30, ms = Object.keys(EXPED3[E.M.k].mat), m = ms[Math.floor(Math.random() * ms.length)]; cobre(c); add(m, 2); sfx('item'); await say('* Dentro: ' + c + ' cobres e ' + MAT3[m].nm.toLowerCase() + '. [Um baú achando um baú. Não comento.]'); }
    else if (r.r) { await say('* A tampa emperra. Ele continua lá, brilhando, debochado.'); }
  }
}

// ---------- o laço da expedição ----------
async function exploraExp7(k, ganho) {
  const seed = (Math.random() * 1e9) >>> 0, M = gerarExp7(k, seed);
  const seg = G.grupo3.filter(m => m.id !== 'bau' && m.id !== 'filhote' && ['lume', 'rita', 'tiago'].includes(m.id)).slice(0, 2).map(m => m.id);
  EX7 = { M, chao: chaoExp7(M), px: 1 * TS7 + 8, py: (M.py[1] + 1) * TS7 + 4, dir: [1, 0], passo: 0, anda: false, t: 0, trilha: [], seg, ganho, acao: null, ocup: false, noite: ['noite', 'madrugada'].includes(fase3()), revela: false };
  const cena = () => cena3(t => { atualizaExp7(); desenhaExp7(t); }, []);
  cena(); await fadeIn(16);
  if (!G.flags.tutExp7) { G.flags.tutExp7 = true; await say('[A trilha é nova toda vez. Lá no fim tem um acampamento: é de lá que vem o material. No caminho, o que tiver um "?" em cima dá para examinar com Z. Obstáculo se resolve no DADO. Patrulha que te vê vem atrás.]', 'sis'); }
  else await say('* ' + EXPED3[k].nm + '. ' + (EX7.noite ? 'De noite tudo aqui parece maior. E mais perto.' : 'O caminho é bom de dia. Bom demais.'));
  try {
    for (;;) {
      EX7.acao = null; EX7.ocup = false;
      while (!EX7.acao) await wait(1);
      const a = EX7.acao; EX7.ocup = true; EX7.anda = false;
      if (a.tipo === 'obj') { await eventoObj7(a.o); continue; }
      if (a.tipo === 'menu' || a.tipo === 'sair') {
        const q = await choose('* Voltar para ' + nomeVila3() + ' agora? O que já foi juntado vai junto.', ['Seguir explorando', 'Voltar ao vale'], 'n');
        if (q === 1) return 'volta'; if (a.tipo === 'sair') EX7.px = 14; continue;
      }
      if (a.tipo === 'luta' || a.tipo === 'camp') {
        const grande = a.tipo === 'camp';
        if (grande) await say('* O acampamento. Fogueira acesa, gente de pé. E, claro, eles já estavam esperando.'); else await say('* ' + (a.p.viu ? 'Eles alcançaram vocês.' : 'Vocês deram de cara com uma patrulha.'));
        const cfg = { inimigos: grande ? EXPED3[k].inim() : a.p.ids.slice(), seed: (Math.random() * 9999) | 0, bioma: EXPED3[k].bioma, hora: hora3(), lidos: temPred3('torre') };
        const r = await lutaVila3(cfg);
        cena(); await fadeIn(12);
        if (r !== 'win') return 'perdeu';
        if (grande) { a.o.ativo = false; for (const [m, [lo, hi]] of Object.entries(EXPED3[k].mat)) ganho[m] = (ganho[m] || 0) + Math.floor(rand(lo, hi + 1)); sfx('item'); await say('* O acampamento é de vocês. Caixotes, sacos, ferramentas: tudo o que vieram buscar.'); return 'fim'; }
        a.p.ativo = false; G.hora3 = hora3() + 10;
      }
    }
  } finally { EX7 = null; }
}
// o que acontece depois (chamado pela expedição): material, tempo, o resumo
async function fimExp7(k, E, ganho, res) {
  if (res === 'perdeu') { G.hora3 = hora3() + 180; await say('[Recuamos. O que estava na mão caiu na fuga. Ninguém ficou para trás.]', 'sis'); for (const m of G.grupo3) m.hp = m.mhp; return; }
  const V3 = vila3(); for (const [m, n] of Object.entries(ganho)) V3.mat[m] = (V3.mat[m] || 0) + n;
  G.hora3 = hora3() + (res === 'volta' ? 120 : 180);
  cena3(t => E.bg(t), [atorEu(100, 176), atorLume3(130, 172), atorSp('rita', 70, 172)]); await fadeIn(12);
  const L = Object.entries(ganho).filter(([, n]) => n > 0);
  sfx('item'); await panel([(res === 'volta' ? 'Voltaram antes do acampamento. ' : '') + 'Material levado para ' + nomeVila3() + ':', ...(L.length ? L.map(([m, n]) => '  ' + MAT3[m].nm + ' +' + n + '   (total ' + V3.mat[m] + ')') : ['  nada desta vez'])], { title: E.nm, x: -OXW() + Math.max(8, (W - 220) / 2), y: 70, w: 220 });
  await fadeOut(16);
}
