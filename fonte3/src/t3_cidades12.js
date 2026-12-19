// ================= T3: CIDADES EXPLORÁVEIS (v13) =================
// Pedido do usuário: "Auren não tem mapa explorável, o que é um desperdício, já que tínhamos todo o conteúdo do jogo da T2,
// pode arrumar isso? Claro, pode adicionar mudança, mas deixe os mapas exploráveis, faça o mesmo pelos outros reinos".
// COMO FUNCIONA: os menus das cidades continuam existindo por baixo (a história e as travas são as mesmas), mas a lista
// vira um MAPA ANDÁVEL. Cada opção do menu mora num lugar: a porta do Palácio é a Audiência, a feira é o Mercado, a
// torre é o campanário, a saída da cidade é "Voltar". O que não tem lugar (formação, equipamento, salvar, o ovo) fica
// no menu do bolso (X). Os mapas vêm de t3_cidades12_mapas.js (gerados e validados por cidades/mapas12.py).
//  - AUREN: Bairro Baixo + Avenida do Festival (as plantas da T2, com mudanças da T3: cartazes do baú, a torre do sino,
//    o Palácio no lugar do palco, a Iolanda, o Tico crescido). SALGEMA, FUNDO-DE-FORJA e o NINHO DO NORTE: novos.
const CID12 = { pos: {}, ult: {}, ativo: false };
const GRUPO12 = { auren: ['baixo', 'avenida'], salgema: ['salgema'], forja: ['forja'], ninho: ['ninho'] };
const TEMA12 = {
  auren: { base: ',', cor: { ',': '#8a8496', ';': '#5a8a48', 't': '#8a6a48', '.': '#9a7048', '~': '#3a5a7a', '#': '#8a8a92', 'X': '#3a3440', 's': '#d8c8a0', 'r': '#6a6a72' } },
  salgema: { base: 's', cor: { ',': '#b8b0a0', 's': '#e0d4b0', '.': '#9a7048', '~': '#3a7a9a', 'r': '#8a8a90', 'X': '#4a4a50', '#': '#9a9aa0' } },
  forja: { base: 'B', cor: { 'B': '#4a3a36', 'r': '#2a2024', 'L': '#ff6a20', 'X': '#2a2024', '.': '#6a5040' } },
  ninho: { base: 'B', cor: { 'B': '#4a3438', 'r': '#2a1e22', 'L': '#ff5a18', 'n': '#c8a050', 'X': '#2a1e22' } }
};
const SOLIDO12 = new Set(['X', '#', '~', 'T', 'L', 'r', 'W', 'n']);
const PORTA12 = { papelaria: { fn: 'papelaria' }, estalagem: { ks: ['esperar'] }, sino: { ks: ['sino', 'sinoV'] } };
const mapa12 = k => { const d = CIDADES12[k]; if (d && !d._portas) { d._portas = true; for (const p of d.pr) if (p.k && PORTA12[p.k] && p.porta != null && !d.spots.some(s => s.x === p.porta && s.y === p.y + p.h - 1)) d.spots.push(Object.assign({ x: p.porta, y: p.y + p.h - 1, w: 1, nome: p.nome }, PORTA12[p.k])); } return d; };
const tile12 = (d, x, y) => (d.rows[y] && d.rows[y][x]) || 'r';
function temaDe12(d) { return TEMA12[d.tema] || TEMA12.auren; }

// ---------- o chão (desenhado uma vez por mapa) ----------
function chao12(d) {
  const k = 'chao12' + d.nm; if (A3[k]) return A3[k];
  const T = temaDe12(d), c = mk(d.w * 16, d.h * 16), g = c.getContext('2d'), R = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
  for (let y = 0; y < d.h; y++) for (let x = 0; x < d.w; x++) {
    let ch = tile12(d, x, y); if (ch === 'W') ch = T.base;
    const X = x * 16, Y = y * 16, C = ramp(T.cor[ch] || T.cor[T.base] || '#6a6a6a'), hsh = (x * 73 + y * 151) % 97;
    switch (ch) {
      case ',': R(X, Y, 16, 16, C[1]); for (let j = 0; j < 4; j++) { const o = ((j + y) % 2) * 3; for (let i = -1; i < 4; i++) { const sx = X + o + i * 5, v = (hsh * (i + 3) + j * 7 + x) % 6, cor = v === 0 ? C[3] : v === 1 ? C[1] : C[2];
          const a = Math.max(X, sx), b = Math.min(X + 16, sx + 4); if (b > a) { R(a, Y + j * 4, b - a, 3, cor); if (sx >= X) R(sx, Y + j * 4, 1, 1, C[3]); R(a, Y + j * 4 + 2, b - a, 1, v === 0 ? C[2] : C[1]); } } } break;
      case ';': R(X, Y, 16, 16, C[2]); for (let i = 0; i < 5; i++) R(X + (hsh * (i + 3)) % 15, Y + (hsh * (i + 7)) % 14, 1, 2, i % 2 ? C[3] : C[1]); if (hsh % 9 === 0) { R(X + 6, Y + 6, 2, 2, ['#f0c040', '#e86890', '#f0f0f8'][hsh % 3]); } break;
      case 't': case 's': R(X, Y, 16, 16, C[2]); for (let i = 0; i < 6; i++) R(X + (hsh * (i + 2)) % 15, Y + (hsh * (i + 5)) % 15, 1, 1, i % 3 ? C[1] : C[3]); break;
      case '.': R(X, Y, 16, 16, C[2]); for (let j = 0; j < 4; j++) { R(X, Y + j * 4 + 3, 16, 1, C[1]); R(X + ((x + j) % 2 ? 5 : 11), Y + j * 4, 1, 3, C[1]); } break;
      case '~': R(X, Y, 16, 16, C[2]); R(X, Y + (hsh % 12), 16, 1, C[3]); break;
      case '#': R(X, Y, 16, 16, C[1]); R(X, Y, 16, 5, C[3]); R(X, Y + 5, 16, 1, C[0]); for (let i = 0; i < 16; i += 8) R(X + i + (y % 2) * 4, Y + 6, 1, 10, C[0]); break;
      case 'r': R(X, Y, 16, 16, C[1]); for (let i = 0; i < 4; i++) R(X + (hsh * (i + 1)) % 13, Y + (hsh * (i + 4)) % 13, 3, 2, i % 2 ? C[2] : C[0]); if (tile12(d, x, y + 1) !== 'r' && tile12(d, x, y + 1) !== 'X') { R(X, Y + 12, 16, 4, C[0]); R(X, Y + 11, 16, 1, C[2]); } break;
      case 'B': R(X, Y, 16, 16, C[2]); R(X + (hsh % 8), Y + (hsh % 11), 6, 1, C[1]); R(X + ((hsh * 3) % 10), Y + ((hsh * 7) % 13), 1, 3, C[1]); if (hsh % 7 === 0) R(X + 4, Y + 9, 2, 1, C[3]); break;
      case 'L': { R(X, Y, 16, 16, '#a82a0a'); const viz = (a, b) => tile12(d, a, b) === 'L';
        if (!viz(x, y - 1)) { R(X, Y, 16, 3, '#3a1a10'); R(X, Y + 3, 16, 1, '#6a2a10'); } if (!viz(x, y + 1)) { R(X, Y + 13, 16, 3, '#2a1210'); }
        if (!viz(x - 1, y)) R(X, Y, 2, 16, '#3a1a10'); if (!viz(x + 1, y)) R(X + 14, Y, 2, 16, '#3a1a10');
        for (let i = 0; i < 3; i++) R(X + (hsh * (i + 2)) % 11, Y + 5 + (hsh * (i + 1)) % 6, 4 + i, 2, i ? '#ff7a18' : '#ffc040'); break; }
      case 'n': { const B = ramp(T.cor.B); R(X, Y, 16, 16, B[2]); for (let i = 0; i < 9; i++) R(X + (hsh * (i + 2)) % 14, Y + (hsh * (i + 3)) % 14, 3, 1, i % 2 ? C[3] : C[1]); break; }
      default: R(X, Y, 16, 16, C[1]); R(X, Y, 16, 1, C[2]);
    }
    // borda de calçada onde a rua encontra grama/terra
    if (ch === ',' && [';', 't', 's'].includes(tile12(d, x, y - 1))) R(X, Y, 16, 2, C[3]);
  }
  return A3[k] = c;
}

// ---------- prédios (fachada em 3/4: telhado em cima, parede com janelas embaixo) ----------
const COR_PRED12 = {
  casaA: ['#8a3a3a', '#c8b498'], casaB: ['#4a4a6a', '#b8a890'], papelaria: ['#2a5a5a', '#d8c8a8'], estalagem: ['#6a3a22', '#c8a878'], quarteirao: ['#5a3a3a', '#a89480'],
  palacete: ['#3a4a6a', '#e0d8c8'], palacio: ['#d8c060', '#f0ece0'], torre: ['#4a4a52', '#9a9298'], santuario: ['#4a7aa8', '#f0ece4'], casaSal: ['#3a8a8a', '#e8e0d0'],
  armazem: ['#6a5030', '#a8885a'], farol: ['#c83a3a', '#f0ece8'], forjaMae: ['#3a2a26', '#5a4a44'], oficinaAnao: ['#3a2a26', '#6a5a50'], casaAnao: ['#3a2a26', '#5a4a44']
};
function predioArt12(p, noite) {
  const k = 'pr12' + p.e + p.w + 'x' + p.h + (p.porta != null ? p.porta - p.x : 'n') + (noite ? 'N' : '') + (p.e === 'torre' ? (G.flags.sinoVisto11 ? 'v' : 's') : '');
  if (A3[k]) return A3[k];
  const W0 = p.w * 16, extra = ['torre', 'farol', 'palacio'].includes(p.e) ? 24 : 6, H0 = p.h * 16 + extra, c = mk(W0, H0), g = c.getContext('2d');
  const R = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
  const [tc, pc] = COR_PRED12[p.e] || COR_PRED12.casaA, T = ramp(tc), Pw = ramp(pc);
  const parede = p.e === 'quarteirao' ? 18 : ['forjaMae', 'oficinaAnao', 'casaAnao'].includes(p.e) ? Math.min(H0 - 10, 44) : ['torre', 'farol'].includes(p.e) ? H0 - 22 : p.e === 'palacio' ? 48 : 28;
  const yp = H0 - parede, jan = noite ? '#ffd870' : '#3a5a7a', jan2 = noite ? '#ffb040' : '#5a7a9a';
  if (['forjaMae', 'oficinaAnao', 'casaAnao'].includes(p.e)) {   // ESCAVADO NA ROCHA
    R(0, 0, W0, H0, T[1]); for (let i = 0; i < W0; i += 7) R(i, (i * 13) % 9, 4, 2, T[0]);
    R(2, yp, W0 - 4, parede, Pw[1]); R(2, yp, W0 - 4, 3, Pw[3]); for (let x = 6; x < W0 - 6; x += 10) R(x, yp + 6, 1, parede - 8, Pw[0]);
    if (p.e === 'forjaMae') { const cx = W0 / 2; R(cx - 30, yp - 8, 60, parede + 8, '#2a1a16'); R(cx - 26, yp - 4, 52, 6, '#6a4a3a'); for (let i = 0; i < 6; i++) R(cx - 22 + i * 8, yp - 4, 2, 4, '#c8a060'); R(cx - 18, yp + 10, 36, parede - 10, '#1a0806'); R(cx - 15, H0 - 16, 30, 12, '#ff6a18'); R(cx - 9, H0 - 22, 18, 8, '#ffb040'); R(cx - 4, H0 - 26, 8, 6, '#ffe8a0'); }
    else { for (let i = 0; i < 3; i++) R(8 + i * ((W0 - 20) / 2), yp + 8, 6, 8, jan2); R(4, yp + 2, W0 - 8, 2, '#c8a060'); }
  } else if (p.e === 'torre') {
    R(2, 0, W0 - 4, H0, Pw[1]); R(2, 0, 3, H0, Pw[3]); for (let y = 6; y < H0; y += 8) R(2, y, W0 - 4, 1, Pw[0]);
    R(0, 0, W0, 6, T[2]); R(W0 / 2 - 2, -2, 4, 4, T[3]);
    R(W0 / 2 - 10, 10, 20, 24, '#120c18'); R(W0 / 2 - 10, 10, 20, 2, Pw[3]);
    if (!G.flags.sinoVisto11) { const B = ramp('#8a6a3a'); R(W0 / 2 - 7, 16, 14, 14, B[2]); R(W0 / 2 - 8, 28, 16, 3, B[3]); R(W0 / 2 - 6, 17, 3, 10, B[3]); R(W0 / 2 + 1, 18, 1, 9, '#1a1010'); }
    else { R(W0 / 2 - 1, 12, 2, 10, '#6a5a4a'); }
    R(W0 / 2 - 4, 44, 8, 10, jan);
  } else if (p.e === 'farol') {
    for (let y = 18; y < H0; y++) { const lw = Math.round(W0 * 0.32 + (y / H0) * W0 * 0.3); R(W0 / 2 - lw / 2, y, lw, 1, Math.floor(y / 12) % 2 ? '#c83a3a' : '#f0ece8'); }
    R(W0 / 2 - 10, 6, 20, 13, '#3a3a44'); R(W0 / 2 - 7, 8, 14, 9, noite ? '#fff0a0' : '#9ab8c8'); R(W0 / 2 - 12, 4, 24, 3, '#2a2a30'); R(W0 / 2 - 3, 0, 6, 4, '#2a2a30');
  } else {
    // telhado
    const ytop = p.e === 'palacio' ? 6 : 0;
    R(0, ytop, W0, yp - ytop, T[2]);
    for (let y = ytop + 3; y < yp - 2; y += 5) { R(0, y, W0, 1, T[1]); for (let x = (y % 2) * 4; x < W0; x += 8) R(x, y - 4, 1, 4, T[1]); }
    R(0, yp - 3, W0, 3, T[0]); R(0, ytop, W0, 2, T[3]);
    if (p.e === 'palacio') { R(W0 / 2 - 22, 0, 44, 10, T[3]); R(W0 / 2 - 2, -2, 4, 8, '#fff0b0'); for (let i = 0; i < 5; i++) R(14 + i * ((W0 - 34) / 4), ytop + 2, 4, yp - ytop, Pw[3]); }
    else if (p.w >= 5 && p.e !== 'quarteirao') { R(W0 - 14, 2, 6, 10, '#6a5a5a'); R(W0 - 15, 1, 8, 2, '#4a3a3a'); }
    // parede
    R(0, yp, W0, parede, Pw[2]); R(0, yp, W0, 2, Pw[3]); R(0, H0 - 3, W0, 3, Pw[0]);
    const nj = Math.max(1, Math.floor(W0 / 22)); for (let i = 0; i < nj; i++) { const jx = Math.round((i + 0.5) * W0 / nj) - 4; if (p.porta != null && Math.abs(jx + 4 - ((p.porta - p.x) * 16 + 8)) < 12) continue; R(jx, yp + 6, 8, 9, '#2a2430'); R(jx + 1, yp + 7, 6, 7, (i + p.x) % 3 ? jan : jan2); R(jx + 1, yp + 10, 6, 1, '#2a2430'); R(jx - 1, yp + 15, 10, 2, Pw[1]); }
    if (p.e === 'palacio') { for (let i = 0; i < 6; i++) R(6 + i * ((W0 - 16) / 5), yp, 5, parede - 3, Pw[4]); R(0, H0 - 6, W0, 6, Pw[1]); }
    if (p.e === 'santuario') { R(W0 / 2 - 3, 4, 6, 10, '#f0ece4'); R(W0 / 2 - 6, 7, 12, 3, '#f0ece4'); }
  }
  // porta
  if (p.porta != null) {
    const dx = (p.porta - p.x) * 16, big = p.e === 'palacio';
    if (big) { R(dx - 14, H0 - 34, 44, 34, '#3a2a10'); R(dx - 12, H0 - 32, 40, 32, noite ? '#ffe8a0' : '#fff4d0'); R(dx - 12, H0 - 32, 40, 4, '#d8c060'); R(dx + 7, H0 - 30, 2, 30, '#d8c060'); }
    else { R(dx + 2, H0 - 18, 12, 18, '#2a1a10'); R(dx + 3, H0 - 17, 10, 17, ['forjaMae'].includes(p.e) ? '#1a0806' : '#6a4422'); R(dx + 3, H0 - 17, 10, 2, '#8a5a2a'); R(dx + 10, H0 - 9, 2, 2, '#ffc040'); }
  }
  return A3[k] = c;
}

// ---------- enfeites ----------
function decoArt12(o, t, noite) {
  const k = 'dc12' + o.k + (o.v || 0) + (o.w || 1) + (noite ? 'N' : '');
  const fixo = () => { if (A3[k]) return A3[k]; let c;
    const P = (w, h) => { c = mk(w, h); return c.getContext('2d'); };
    switch (o.k) {
      case 'poste': { const g = P(10, 30); g.fillStyle = '#2a2430'; g.fillRect(4, 8, 2, 22); g.fillRect(2, 28, 6, 2); g.fillStyle = '#3a3440'; g.fillRect(1, 2, 8, 7); g.fillStyle = noite ? '#ffe080' : '#c8c0a0'; g.fillRect(2, 3, 6, 5); g.fillStyle = '#2a2430'; g.fillRect(4, 0, 2, 2); break; }
      case 'barraca': { const W0 = (o.w || 3) * 16, g = P(W0, 30), cor = ['#c83a3a', '#3a7ac8', '#d8a030', '#4a9a5a', '#a85ac8', '#c86a30', '#3a9aa8', '#c84a7a', '#8a6a3a'][(o.v || 0) % 9];
        g.fillStyle = '#5a3a22'; g.fillRect(2, 8, 2, 22); g.fillRect(W0 - 4, 8, 2, 22); g.fillStyle = '#8a6a48'; g.fillRect(1, 18, W0 - 2, 8); g.fillStyle = '#6a4a30'; g.fillRect(1, 24, W0 - 2, 2);
        for (let x = 0; x < W0; x += 8) { g.fillStyle = (x / 8) % 2 ? cor : '#f0ece0'; g.fillRect(x, 2, 8, 8); g.fillRect(x + 2, 10, 4, 2); }
        for (let i = 0; i < 4; i++) { g.fillStyle = ['#e8c050', '#c84a4a', '#7ac858', '#d8d0c0'][(i + (o.v || 0)) % 4]; g.fillRect(5 + i * (W0 - 10) / 4, 15, 5, 4); } break; }
      case 'marco': { const g = P(12, 22); g.fillStyle = '#6a6a76'; g.fillRect(3, 4, 6, 18); g.fillStyle = '#8a8a96'; g.fillRect(3, 4, 2, 18); g.fillStyle = '#ffb040'; g.fillRect(5, 0, 2, 6); g.fillStyle = '#ffe8a0'; g.fillRect(5, 1, 2, 2); break; }
      case 'quadro': { const g = P(18, 24); g.fillStyle = '#5a3a22'; g.fillRect(2, 8, 2, 16); g.fillRect(14, 8, 2, 16); g.fillStyle = '#7a5432'; g.fillRect(0, 2, 18, 14); g.fillStyle = '#e8dcc0'; g.fillRect(2, 4, 6, 8); g.fillRect(10, 4, 6, 5); g.fillStyle = '#c83a3a'; g.fillRect(11, 10, 5, 4); g.fillStyle = '#3a3440'; g.fillRect(3, 6, 4, 1); g.fillRect(3, 8, 4, 1); break; }
      case 'lanternaGrande': { const g = P(16, 40); g.fillStyle = '#2a2430'; g.fillRect(7, 12, 2, 28); g.fillRect(4, 38, 8, 2); g.fillStyle = '#c8a040'; g.fillRect(2, 2, 12, 12); g.fillStyle = '#fff4c0'; g.fillRect(4, 4, 8, 8); g.fillStyle = '#c8a040'; g.fillRect(6, 0, 4, 2); break; }
      case 'canteiro': { const g = P(16, 14); g.fillStyle = '#6a6270'; g.fillRect(0, 6, 16, 8); g.fillStyle = '#3a6a3a'; g.fillRect(1, 3, 14, 4); for (let i = 0; i < 4; i++) { g.fillStyle = ['#e86890', '#f0c040', '#a878e8', '#f0f0f8'][i]; g.fillRect(2 + i * 4, 1 + (i % 2), 3, 3); } break; }
      case 'barco': { const g = P(30, 14); g.fillStyle = '#6a4422'; g.beginPath(); g.moveTo(0, 4); g.lineTo(30, 4); g.lineTo(25, 12); g.lineTo(5, 12); g.fill(); g.fillStyle = '#c8a878'; g.fillRect(2, 4, 26, 2); g.fillStyle = '#3a8a8a'; g.fillRect(4, 7, 22, 2); break; }
      case 'redes': { const g = P(20, 24); g.fillStyle = '#5a3a22'; g.fillRect(1, 2, 2, 22); g.fillRect(17, 2, 2, 22); g.fillRect(1, 2, 18, 2); g.strokeStyle = '#c8c0a8'; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(3, 5 + i * 3); g.lineTo(17, 7 + i * 3); g.stroke(); } break; }
      case 'pedraVesper': { const g = P(32, 26); g.fillStyle = '#4a4a52'; g.fillRect(2, 4, 28, 22); g.fillStyle = '#6a6a72'; g.fillRect(2, 4, 28, 3); g.fillStyle = '#2a2a30'; for (let i = 0; i < 4; i++) g.fillRect(6, 10 + i * 4, 20 - (i % 2) * 6, 1); g.fillStyle = '#c8a060'; g.fillRect(8, 22, 16, 1); break; }
      case 'bigorna': { const g = P(18, 14); g.fillStyle = '#4a4a54'; g.fillRect(2, 2, 14, 4); g.fillRect(14, 3, 4, 2); g.fillRect(6, 6, 6, 5); g.fillStyle = '#5a3a22'; g.fillRect(3, 11, 12, 3); break; }
      case 'cristal': { const g = P(14, 22); g.fillStyle = '#c83a10'; g.fillRect(4, 6, 6, 16); g.fillStyle = '#ffb040'; g.fillRect(5, 2, 4, 14); g.fillStyle = '#ffe8a0'; g.fillRect(6, 4, 1, 8); break; }
      case 'pedraQuente': { const g = P(32, 16); g.fillStyle = '#5a3a2a'; g.fillRect(1, 4, 30, 12); g.fillStyle = '#8a4a2a'; g.fillRect(3, 4, 26, 4); g.fillStyle = '#ff8a30'; for (let i = 0; i < 5; i++) g.fillRect(4 + i * 6, 9, 3, 1); break; }
      default: { P(4, 4); }
    }
    return A3[k] = c; };
  if (o.k === 'arvore') return vmArvore(((o.x + o.y) % 3));
  if (o.k === 'braseiro') return braseiroArt6(true);
  return fixo();
}

// ---------- gente das cidades (pessoa5 = o mesmo jeito de desenhar os moradores do vale) ----------
const GENTE12 = {
  tico: { k: 'tico12', pele: '#c8906a', cab: '#2a1a14', corte: 'curto', roupa: '#c8a040', mini: true },
  feira: { k: 'feira12', pele: '#e0b090', cab: '#6a3a22', corte: 'coque', roupa: '#8a3a4a', avental: '#e8e0d0', saia: true },
  feira2: { k: 'feira12b', pele: '#a8704a', cab: '#1a1a1a', corte: 'longo', roupa: '#3a7a5a', avental: '#e8e0d0', saia: true },
  velha: { k: 'velha12', pele: '#e0b090', cab: '#e8e8ec', corte: 'coque', roupa: '#5a4a6a', saia: true },
  crianca: { k: 'crianca12', pele: '#d8a07a', cab: '#8a5a2a', corte: 'curto', roupa: '#4a7ac8', mini: true },
  lavadeira: { k: 'lav12', pele: '#8a5a3a', cab: '#1a1a1a', corte: 'tranca', roupa: '#c8c0a8', saia: true },
  guarda: { k: 'guarda12', pele: '#d8a07a', cab: '#3a2a1a', corte: 'curto', roupa: '#3a4a7a', roupa2: '#c8a040' },
  poeta: { k: 'poeta12', pele: '#e0b090', cab: '#3a2a1a', corte: 'longo', roupa: '#2a2a3a', barba: 'curta' },
  passante: { k: 'pass12', pele: '#c8906a', cab: '#5a3a22', corte: 'curto', roupa: '#6a5a3a' },
  pregoeiro: { k: 'preg12', pele: '#e0b090', cab: '#8a8a8a', corte: 'curto', roupa: '#8a2a2a', roupa2: '#d8c060', barba: 'curta' },
  dama: { k: 'dama12', pele: '#f0c8a8', cab: '#c8a050', corte: 'cachos', roupa: '#7a4a8a', saia: true },
  iolanda: { k: 'iol12', pele: '#e0b090', cab: '#2a1a1a', corte: 'coque', roupa: '#2a5a5a', saia: true },
  pescador: { k: 'pesc12', pele: '#a8704a', cab: '#3a2a1a', corte: 'curto', roupa: '#3a6a8a', barba: 'curta' },
  bento: { k: 'bento12', pele: '#c8906a', cab: '#e8e8ec', corte: 'curto', roupa: '#2a3a5a', barba: 'longa' },
  durgo: DURGO6, hilda: HILDA6,
  anao: { k: 'anao12a', pele: '#c8906a', cab: '#8a3a1a', corte: 'curto', barba: 'longa', roupa: '#4a3a2a', avental: '#6a4a30', mini: true },
  anao2: { k: 'anao12b', pele: '#e0b090', cab: '#6a6a6a', corte: 'curto', barba: 'longa', roupa: '#3a4a5a', mini: true },
  anao3: { k: 'anao12c', pele: '#a8704a', cab: '#2a1a14', corte: 'tranca', roupa: '#5a2a2a', saia: true, mini: true }
};
function sprGente12(n, t) {
  const f = n.mov ? Math.floor(t / 9) : 0, dir = n.dir[1] < 0 && !n.dir[0] ? 'c' : n.dir[1] > 0 && !n.dir[0] ? 'f' : 'l';
  if (n.p === 'santa') { const c = santaArt6(Math.floor(t / 40)); return c ? reduz10(c, Math.min(1, 30 / c.height)) : null; }
  if (n.p === 'sarca') { const c = sarcaArt(Math.floor(t / 20), ''); return c ? reduz10(c, Math.min(1, 44 / c.height)) : null; }
  if (n.p === 'dragaoP' || n.p === 'dragaoP2') return meia(filhoteArt3(Math.floor(t / 14), n.p === 'dragaoP' ? 'brasa' : 'geada', '', 2));
  const D = GENTE12[n.p] || GENTE12.passante; return pessoa5(D, f, dir, '');
}
function npcs12(d) { return (d.npcs || []).map(n => Object.assign({}, n, { px: n.x * 16 + 8, py: n.y * 16 + 14, dir: [0, 1], mov: false, alvo: 1, pausa: ri5(20, 80) })); }
function npcAnda12(n) {
  if (!n.anda) return; if (n.pausa > 0) { n.pausa--; n.mov = false; return; }
  const [x0, y0, x1, y1] = n.anda, tx = (n.alvo ? x1 : x0) * 16 + 8, ty = (n.alvo ? y1 : y0) * 16 + 14, dx = tx - n.px, dy = ty - n.py;
  if (Math.abs(dx) + Math.abs(dy) < 1) { n.alvo = 1 - n.alvo; n.pausa = ri5(40, 120); n.mov = false; return; }
  n.mov = true; if (Math.abs(dx) > 0.5) { n.px += Math.sign(dx) * 0.4; n.dir = [Math.sign(dx), 0]; } else { n.py += Math.sign(dy) * 0.4; n.dir = [0, Math.sign(dy)]; }
}

// ---------- falas ----------
const FALA12 = {
  tico: () => [G.flags.c5Fim3 ? '* Um rapazinho de boné torto, mais alto do que você lembrava: "Baú! O Bairro Baixo tem uma aposta: quem vê você de tampa aberta ganha pastel. Abre aí. Só um pouquinho."' : '* Um rapazinho de boné torto encosta na parede: "Eu te conheço. Todo mundo do Bairro Baixo te conhece. A gente só não fala alto." Ele pisca.',
    '* O rapazinho: "O Dito foi trabalhar no porto. Eu fiquei. Alguém tem que contar quantos guardas passam por dia. São onze. Doze quando chove."'],
  feira: () => ['* A feirante embrulha batata em jornal. "Frasco de âmbar ficou caro, viu? Depois que a Coroa começou a contar quem compra."', '* "Você é o baú do cartaz? ...Não precisa responder. Leva uma maçã. Pela casa."'],
  baixo: () => ['* "O canal sobe quando chove e desce quando a Coroa quer. Aqui embaixo a gente aprendeu a não perguntar."', '* "Teve um tempo em que o Bairro Baixo se escondia dos Marcos. Agora a gente se esconde dos cartazes. Muda o papel, não muda a parede."', '* Uma senhora sacode o tapete na janela: "Ainda tem gente que acende vela para o baú, sabia? Escondido. Atrás do pão."'],
  crianca: () => ['* Uma criança corre em volta de você fazendo "nhac, nhac". Depois foge rindo.', '* "Mamãe disse que se eu não comer a sopa o baú me engole." Ela te olha. Você olha para ela. "...Eu vou comer a sopa."'],
  guarda: () => [G.humano3 ? '* O guarda te mede de cima a baixo. "Circulando, senhor. Circulando."' : '* O guarda olha para o baú andando sozinho, olha para o cartaz na parede, olha de novo para você. Decide que não está pago para isso.'],
  guardaPal: () => ['* "O Palácio só recebe quem foi chamado." O guarda nem mexe o olho.', '* A luz atrás das janelas do Palácio não pisca. As tochas da rua piscam. A dele não.'],
  poeta: () => ['* Um rapaz de cabelo comprido declama para o canal: "Ó baú, que guardas o que a cidade esquece..." Ele para. "Ainda não rima. Volte amanhã."', '* O poeta: "Escrevi trinta e um versos sobre você. Rasguei trinta. O que sobrou é segredo."'],
  pregoeiro: () => [G.flags.c5Fim3 ? '* O pregoeiro lê: "Por ordem do Palácio, ficam RETIRADOS os relógios das praças." Ninguém pergunta por quê. Todo mundo olha para o céu para saber a hora.' : '* O pregoeiro lê: "A Coroa lembra a todos que dobradores de espaço não registrados devem se apresentar." Ele olha para você. Você é um baú. Ele segue lendo.',
    '* "Recompensa por informação sobre o BAÚ DO VÃO." Ele abaixa o papel. "...A recompensa caiu pela metade este mês. Ninguém sabe se é bom ou ruim para você."'],
  pastel: () => ['* A pasteleira estica a massa com o rolo: "Pastel de festa, dez cobres. De carne, de queijo ou de saudade." "...De saudade?" "É de banana. O povo que chama assim."'],
  avenida: () => ['* "Dizem que o baú do cartaz tem uma casa com dentes." "Dizem que tem um DRAGÃO." "Dizem que a casa é o dragão."', '* Uma dama de leque: "Na Avenida a gente finge que não vê nada. É mais elegante."', '* "No Festival, ano passado, uma lanterna caiu do palco e não apagou. Ficou acesa no chão a noite inteira. Ninguém teve coragem de pegar."'],
  iolanda: () => ['* Iolanda, da Papelaria Pena & Fuligem, fecha o caderno de contas: "Tinta de Superfície eu não vendo mais, a Coroa proibiu. ...Mas eu tenho uma caixa nos fundos com o seu nome. Escrito a lápis. Para apagar rápido."', '* Iolanda: "Eu desconfiei de você desde o primeiro dia. Continuo desconfiando. É assim que eu gosto das pessoas."'],
  salgema: () => ['* "O mar voltou a cantar. A pesca voltou junto. Quem ouve com atenção diz que tem um baú no refrão."', '* Um velho remenda a rede: "Sal guarda o peixe. Baú guarda gente. Cada um com o seu ofício."', '* "A Irmã Celeste anda descalça no sal desde menina. Diz que é para lembrar o que dói."'],
  salgemaC: () => ['* Uma criança mostra um cristal de sal do tamanho de um punho: "Achei na pedra. Você quer? Não pode comer."'],
  santa: () => ['Vai com Deus. E com sal.', 'O mar não perdoa. Mas ele lembra. Às vezes isso é melhor.'],
  bento: () => ['* O Mestre Bento limpa a lente do farol com a manga: "Pedra-luz do vale. Acende melhor que âmbar. Não conta para a Coroa."'],
  durgo: () => ['* Durgo bate o martelo uma vez na bigorna, só para ouvir. "Anão não agradece. Anão esquenta." Ele te oferece um banco perto do fogo.'],
  hilda: () => ['* Hilda nem tira o olho da peça: "As luvas ainda servem? Se não servirem, a culpa é da sua mão."'],
  anao: () => ['* "Teve um ano em que a Forja-Mãe esfriou. A gente contou as brasas uma por uma. Ninguém quer contar de novo."', '* Um anão de barba trançada: "Superfície fede a chuva. Aqui embaixo fede a trabalho. Eu prefiro."'],
  sarca: () => ['* A Sarça te olha de cima, de lado, como dragão olha: "Mímico. Você cresceu. Ainda cabe na porta?"'],
  dragao: () => ['* Um dragãozinho fareja a sua tampa, espirra uma faísca e volta a dormir.', '* Dois dragões jovens disputam uma pedra quente. Você fica fora disso.']
};
const FN12 = {
  marco: async () => { salvar3(); sfx('item'); await say('* O Marco de pedra ainda tem a marca de âmbar no topo. Você encosta a tampa. Salvo.'); },
  bueiro: async () => say(G.flags.c5Fim3 ? '* A grade do bueiro foi soldada por ordem da Coroa. Lá embaixo, bem fundo, ainda dá para ouvir água correndo.' : '* A grade velha do bueiro. Lá embaixo, água correndo e um cheiro de pedra molhada. Alguém riscou um "31" na tampa, bem pequeno.'),
  cartaz: async () => say('* PROCURA-SE: O BAÚ DO VÃO. Recompensa em cobres. O desenho é horrível: deram dentes demais. Alguém escreveu embaixo, a carvão: "ele é mais bonito".'),
  lanterna: async () => say('* A grande lanterna da praça. A chama é branca e não treme, nem com vento. A Lume não chega perto.'),
  pastel: async () => { if ((G.cobres3 || 0) < 10) return say('* Falta cobre para o pastel.'); G.cobres3 -= 10; for (const m of G.grupo3) m.hp = Math.min(m.mhp, m.hp + Math.round(m.mhp * 0.1)); sfx('heal'); await say('* Pastel de "saudade" (banana). O grupo recupera um pouco de vida. A Lume pede outro.'); },
  largo: async () => say('* O Largo do Hospital está fechado. Dois guardas da Coroa e uma corda. "Obra", diz a placa. Ninguém viu obra nenhuma.'),
  farol: async () => say('* A porta do farol está aberta. Lá em cima, o Mestre Bento cantarola. A luz gira sobre o mar.'),
  bigorna: async () => say('* A bigorna velha da Forja-Mãe, com a marca de um martelo que bateu mil anos no mesmo lugar.'),
  papelaria: async () => say('* A Papelaria Pena & Fuligem. Na vitrine: cadernos, penas, um tinteiro rachado. Na porta, um aviso: "A dona está na Avenida. Volto quando a Coroa deixar."'),
  mestres: async () => say('* O Salão dos Mestres: os nomes de quem fez a montanha falar, gravados em fila. O último, mais novo que os outros: VESPER.')
};

// ---------- o motor ----------
async function cidade12(grupo, ops) {
  const lista = GRUPO12[grupo]; let mk_ = CID12.ult[grupo] || lista[0];
  let d = mapa12(mk_), npcs = npcs12(d), ret = null, ocupado = false, trilha = [];
  const P = { x: 0, y: 0, dir: [1, 0], anda: false, passo: 0 }; CID12.P = P; CID12.d = d;
  const posiciona = (tx, ty) => { P.x = tx * 16 + 8; P.y = ty * 16 + 14; trilha = []; };
  const pos0 = CID12.pos[mk_]; if (pos0) { P.x = pos0[0]; P.y = pos0[1]; } else posiciona(d.chega[0], d.chega[1]);
  const solido = (tx, ty) => { const ch = tile12(d, tx, ty); if (tx < 0 || ty < 0 || tx >= d.w || ty >= d.h) return true; if (SOLIDO12.has(ch)) return true; for (const n of npcs) if (!n.some && !n.fantasma && Math.floor(n.px / 16) === tx && Math.floor((n.py - 4) / 16) === ty && !(Math.abs(n.px - P.x) < 16 && Math.abs(n.py - P.y) < 16)) return true; return false; };   /* v55: quem está colado em você não te prende (você sempre consegue se afastar); fantasma não bloqueia */
  const livre = (px, py) => { for (const [ax, ay] of [[-5, -4], [5, -4], [-5, 0], [5, 0]]) if (solido(Math.floor((px + ax) / 16), Math.floor((py + ay) / 16))) return false; return true; };
  const opDe = ks => { for (const k of ks || []) { const i = ops.findIndex(o => o.k === k); if (i >= 0) return i; } return -1; };
  const alvo = () => {
    const fx = P.x + P.dir[0] * 13, fy = P.y - 6 + P.dir[1] * 13, tx = Math.floor(fx / 16), ty = Math.floor(fy / 16);
    for (const n of npcs) if (!n.some && Math.abs(n.px - fx) < 13 && Math.abs(n.py - 6 - fy) < 14) { const i = n.ks ? opDe(n.ks) : -1; return { n, nome: i >= 0 ? ops[i].label.replace(/^> /, '') : (NOME12[n.p] || 'Conversar') }; }
    for (const s of d.spots) if (tx >= s.x && tx < s.x + (s.w || 1) && ty === s.y) { const i = s.ks ? opDe(s.ks) : -1; return { s, i, nome: s.ks ? (i >= 0 ? ops[i].label.replace(/^> /, '') : s.nome) : s.nome }; }
    return null; };
  const ligadas = () => new Set(lista.flatMap(k => [...mapa12(k).spots, ...mapa12(k).saidas]).flatMap(s => s.ks || []));
  const usarSpot = async (s, i) => {
    if (s.fn) { await FN12[s.fn](); return null; }
    if (i < 0) { await say(s.ks.includes('volta') ? '* Ainda há o que fazer na cidade antes de ir embora.' : '* ' + s.nome + '. Agora não há nada para você aqui.'); return null; }
    const o = ops[i]; if (o.disabled) { sfx('cancel'); await say('* ' + (o.d || 'Agora não.')); return null; }
    return i; };
  const saida = async s => {
    if (s.para) { await fadeOut(8); CID12.pos[mk_] = null; mk_ = s.para; d = mapa12(mk_); CID12.d = d; npcs = npcs12(d); posiciona(s.chega[0], s.chega[1]); CID12.ult[grupo] = mk_; cena3(draw, []); await fadeIn(8); return null; }
    const volta = () => { P.x -= P.dir[0] * 10; P.y -= P.dir[1] * 10; };
    if (s.fn) { await FN12[s.fn](); volta(); return null; }
    const i = opDe(s.ks); if (i < 0 || ops[i].disabled) { await say(i < 0 ? '* Ainda há o que fazer na cidade antes de ir embora.' : '* ' + (ops[i].d || 'Agora não.')); volta(); return null; }
    volta(); return i; };
  let acao = null;
  const draw = t => {
    const T = temaDe12(d), noite = ['noite', 'madrugada'].includes(fase3()), meiaLuz = ['entardecer', 'amanhecer'].includes(fase3());
    // movimento
    if (!ocupado && !acao && !UI.top() && V.fade < 0.3) {
      const dx = (KEYS.right ? 1 : 0) - (KEYS.left ? 1 : 0), dy = (KEYS.down ? 1 : 0) - (KEYS.up ? 1 : 0); P.anda = !!(dx || dy);
      if (P.anda) { P.dir = dx ? [dx, 0] : [0, dy]; P.passo++; const v = G.humano3 ? 1.3 : 1.1; const ox = P.x, oy = P.y; if (livre(P.x + dx * v, P.y)) P.x += dx * v; if (livre(P.x, P.y + dy * v)) P.y += dy * v; if (P.x !== ox || P.y !== oy) { trilha.push([P.x, P.y, P.dir.slice()]); if (trilha.length > 80) trilha.shift(); } }
      const tx = Math.floor(P.x / 16), ty = Math.floor((P.y - 2) / 16);
      for (const s of d.saidas) if (tx >= s.x && tx < s.x + s.w && ty >= s.y && ty < s.y + s.h) { acao = { saida: s }; break; }
      if (!acao && btnp('a')) { const a = alvo(); if (a) acao = { a }; }
      if (!acao && (btnp('b') || btnp('menu'))) acao = { bolso: true };
    } else P.anda = false;
    for (const n of npcs) npcAnda12(n, npcs);
    // câmera
    const cx = Math.round(Math.max(0, Math.min(d.w * 16 - W, P.x - W / 2))), cy = Math.round(Math.max(0, Math.min(d.h * 16 - H, P.y - H / 2 - 8)));
    bx.fillStyle = '#0a0810'; bx.fillRect(0, 0, W, H);
    bx.drawImage(chao12(d), cx, cy, Math.min(W, d.w * 16), Math.min(H, d.h * 16), 0, 0, Math.min(W, d.w * 16), Math.min(H, d.h * 16));
    // água e lava vivas
    for (let ty = Math.floor(cy / 16); ty <= Math.floor((cy + H) / 16); ty++) for (let tx = Math.floor(cx / 16); tx <= Math.floor((cx + W) / 16); tx++) { const ch = tile12(d, tx, ty);
      if (ch === '~') { const yy = ty * 16 + ((t * 0.3 + tx * 5) % 16); bx.fillStyle = 'rgba(200,230,255,0.25)'; bx.fillRect(tx * 16 - cx + ((t + ty * 3) % 8), yy - cy, 6, 1); }
      if (ch === 'L' && (t + tx * 7 + ty * 3) % 50 < 14) { bx.fillStyle = 'rgba(255,230,140,0.45)'; bx.fillRect(tx * 16 - cx + ((tx * 5 + t / 10) % 10 | 0), ty * 16 - cy + 7, 3, 1); } }
    const L = [];
    for (const p of d.pr) { const c = predioArt12(p, noite || meiaLuz), x0 = p.x * 16 - cx, y1 = (p.y + p.h) * 16 - cy; if (x0 > W || x0 + c.width < 0) continue;
      L.push({ y: (p.y + p.h) * 16 - 1, d: () => { bx.drawImage(c, x0, y1 - c.height); if (p.placa && W > 300) { const s = p.placa, w = lineW(rich(s)) + 6, px = (p.porta != null ? p.porta * 16 + 8 : (p.x + p.w / 2) * 16) - cx - w / 2; bx.fillStyle = 'rgba(30,20,12,0.85)'; bx.fillRect(Math.round(px), y1 - 40, w, 10); txt(s, Math.round(px) + 3, y1 - 39, { col: '#e8d8a0' }); }
        if (p.e === 'forjaMae') { const fx = (p.x + p.w / 2) * 16 - cx; luz3(fx, y1 - 12, 60, '#ff8a30', 0.35 + Math.sin(t / 9) * 0.06); } } }); }
    for (const o of d.deco) { if (o.k === 'juiz') { L.push({ y: (o.y + o.h) * 16 - 2, d: () => juiz12(o, t, cx, cy) }); continue; }
      const c = decoArt12(o, t, noite || meiaLuz); if (!c) continue; const ox = o.x * 16 - cx + Math.round(((o.w || 1) * 16 - c.width) / 2), oy = (o.y + 1) * 16 - cy - c.height + (o.k === 'bueiro' ? 0 : 0);
      if (o.k === 'bueiro') { bx.fillStyle = '#2a2430'; bx.fillRect(o.x * 16 - cx + 2, o.y * 16 - cy + 4, 12, 9); bx.fillStyle = '#5a5464'; for (let i = 0; i < 4; i++) bx.fillRect(o.x * 16 - cx + 3 + i * 3, o.y * 16 - cy + 5, 1, 7); continue; }
      if (o.k === 'cartaz') { bx.fillStyle = '#e8dcc0'; bx.fillRect(o.x * 16 - cx + 3, (o.y + 1) * 16 - cy - 20, 11, 13); bx.fillStyle = '#6a2a1a'; bx.fillRect(o.x * 16 - cx + 5, (o.y + 1) * 16 - cy - 17, 7, 5); bx.fillStyle = '#3a3440'; bx.fillRect(o.x * 16 - cx + 4, (o.y + 1) * 16 - cy - 10, 9, 1); continue; }
      L.push({ y: (o.y + 1) * 16 - 2, d: () => { bx.drawImage(c, ox, oy); if (o.k === 'braseiro') { const f = Math.floor(t / 6) % 3; bx.fillStyle = '#ffb040'; bx.fillRect(o.x * 16 - cx + 6 + f, oy + 2, 4, 5); } } }); }
    for (const n of npcs) { if (n.some) continue; const c = sprGente12(n, t + n.id.length * 11); if (!c) continue; const sx = Math.round(n.px - cx), sy = Math.round(n.py - cy); if (sx < -40 || sx > W + 40) continue;
      L.push({ y: n.py, d: () => { const by = Math.round(n.bob || 0); bx.fillStyle = 'rgba(0,0,0,0.25)'; bx.beginPath(); bx.ellipse(sx, sy, c.width / 3, 2, 0, 0, 7); bx.fill(); const esq = c._esq === true, flip = n.dir[0] && (esq ? n.dir[0] > 0 : n.dir[0] < 0); bx.save(); bx.translate(sx, sy - c.height + by); if (flip) { bx.scale(-1, 1); bx.drawImage(c, -Math.round(c.width / 2), 0); } else bx.drawImage(c, -Math.round(c.width / 2), 0); bx.restore(); if (typeof npcDraw12 === 'function') npcDraw12(n, c, sx, sy + by, t); } }); }
    // o grupo vem atrás (Lume, Rita ou Tiago, o filhote), cada um alguns passos depois do outro
    const seg = partyPadrao3().filter(m => m.id !== 'bau');
    seg.forEach((m, i) => { const atras = 16 * (i + 1); if (trilha.length <= atras) return; const [lx, ly, ldir] = trilha[trilha.length - atras], movL = P.anda;
      L.push({ y: ly - 1 - i * 0.01, d: () => { let c = null; try { c = vmSprNPC({ k: m.id, dir: ldir, anda: movL, x: lx, y: ly }, t + i * 7); } catch (e) { c = null; } if (!c) return; const sx = Math.round(lx - cx), sy = Math.round(ly - cy);
        bx.fillStyle = 'rgba(0,0,0,0.25)'; bx.beginPath(); bx.ellipse(sx, sy, c.width / 3, 2, 0, 0, 7); bx.fill(); bx.save(); bx.translate(sx, sy - c.height); if (ldir[0] < 0 && c._esq !== true) { bx.scale(-1, 1); bx.drawImage(c, -Math.round(c.width / 2), 0); } else bx.drawImage(c, -Math.round(c.width / 2), 0); bx.restore(); } }); });
    L.push({ y: P.y, d: () => { const pu = { dir: P.dir, andando: P.anda, st: {}, lado: 'p', humano: G.humano3 }, c0 = G.humano3 ? sprHumano3(P.passo, '', pu) : sprBau3(P.passo, '', pu), c = meia(c0); if (!c) return; const esq = c0 && c0._esq === true, flip = P.dir[0] && (esq ? P.dir[0] > 0 : P.dir[0] < 0), sx = Math.round(P.x - cx), sy = Math.round(P.y - cy);
      bx.fillStyle = 'rgba(0,0,0,0.3)'; bx.beginPath(); bx.ellipse(sx, sy, c.width / 3, 2, 0, 0, 7); bx.fill(); bx.save(); bx.translate(sx, sy - c.height + (P.anda && P.passo % 16 < 8 ? -1 : 0)); if (flip) { bx.scale(-1, 1); bx.drawImage(c, -Math.round(c.width / 2), 0); } else bx.drawImage(c, -Math.round(c.width / 2), 0); bx.restore(); } });
    L.sort((a, b) => a.y - b.y); for (const q of L) q.d();
    // noite: escuro com furos de luz (postes, janelas, lava, a chama da Lume)
    const subterr = d.tema === 'forja' || d.tema === 'ninho';
    if (noite || meiaLuz || subterr) {
      const E = CID12.esc || (CID12.esc = mk(W, H)); if (E.width !== W || E.height !== H) { E.width = W; E.height = H; } const x = E.getContext('2d'); x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, W, H);
      const a = subterr ? 0.45 : noite ? 0.68 : 0.3; x.fillStyle = subterr ? `rgba(20,8,6,${a})` : `rgba(8,10,34,${a})`; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'destination-out';
      const furo = (wx, wy, r, k = 1) => { const sx = wx - cx, sy = wy - cy; if (sx < -r || sx > W + r || sy < -r || sy > H + r) return; const g = x.createRadialGradient(sx, sy, 0, sx, sy, r); g.addColorStop(0, `rgba(0,0,0,${k})`); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(sx - r, sy - r, r * 2, r * 2); };
      for (const o of d.deco) if (['poste', 'braseiro', 'lanternaGrande', 'cristal', 'pedraQuente', 'lareira', 'fogao', 'lampadas', 'musgoLuz', 'janelaEstrela', 'criado'].includes(o.k)) furo(o.x * 16 + 8, o.y * 16 + (o.k === 'poste' ? -6 : 4), o.k === 'lanternaGrande' ? 70 : 46, 0.9);
      for (const p of d.pr) { furo((p.x + p.w / 2) * 16, (p.y + p.h) * 16 - 10, p.e === 'forjaMae' ? 90 : p.e === 'palacio' ? 80 : 30, p.e === 'forjaMae' ? 1 : 0.7); if (p.e === 'farol') furo((p.x + p.w / 2) * 16, p.y * 16 - 8, 80 + Math.sin(t / 20) * 10, 0.9); }
      if (subterr) for (let ty = Math.floor(cy / 16); ty <= Math.floor((cy + H) / 16); ty += 1) for (let tx = Math.floor(cx / 16); tx <= Math.floor((cx + W) / 16); tx += 2) if (tile12(d, tx, ty) === 'L') furo(tx * 16 + 8, ty * 16 + 8, 34, 0.7);
      if (d.tema === 'ninho') furo(19 * 16, 3 * 16, 90, 0.6);
      furo(P.x, P.y - 8, 34, 0.6); if (typeof furosExtra12 === 'function') try { furosExtra12(furo, npcs); } catch (e) { } partyPadrao3().filter(m => m.id !== 'bau').forEach((m, i) => { const at = 16 * (i + 1); if (trilha.length > at) { const [lx, ly] = trilha[trilha.length - at]; furo(lx, ly - 12, m.id === 'lume' ? 56 : 26, m.id === 'lume' ? 0.95 : 0.5); } });
      x.globalCompositeOperation = 'source-over'; bx.drawImage(E, 0, 0);
    }
    if (typeof depois12 === 'function') depois12(cx, cy, t, npcs);
    // HUD
    if (!UI.top()) {
      const nome = cabe7(d.nm + ' · ' + horaFmt3(), W - 12), hw = lineW(rich(nome)) + 10; bx.fillStyle = 'rgba(10,8,20,0.72)'; bx.fillRect(4, 4, hw, 13); txt(nome, 9, 5, { col: '#f0e8d0' });
      const a = ocupado ? null : alvo(), dica = a ? 'Z: ' + a.nome + '   X: menu' : 'Setas: andar   X: menu', d7 = cabe7(dica, W - 20), dw = lineW(rich(d7)) + 10;
      bx.fillStyle = 'rgba(10,8,20,0.75)'; bx.fillRect(Math.round(W / 2 - dw / 2), H - 16, dw, 13); txt(d7, Math.round(W / 2 - dw / 2) + 5, H - 15, { col: a ? '#ffe8a0' : '#c8c0d8' });
    }
  };
  cena3(draw, []); if (V.fade > 0.5) await fadeIn(10);
  if (!G.flags.tutCidade12 && d.tema !== 'casa') { G.flags.tutCidade12 = true; ocupado = true; await say('[A cidade inteira é andável agora. Cada porta e cada barraca é uma escolha. O que não tem lugar — formação, equipamento, salvar — fica no menu (X).]', 'sis'); ocupado = false; }
  for (;;) {
    { let n33 = 0; while (!acao) { if (CENA3.bg === draw && V.scene === 'cena' && V.fade > 0.5 && !V.tw && !UI.top()) { if (++n33 > 60) { n33 = 0; await fadeIn(12); continue; } } else n33 = 0; await wait(1); } }   /* v34: resgate da tela preta só no próprio mapa, depois de 1 s */
    const A = acao; ocupado = true;
    if (A.saida) { const r = await saida(A.saida); if (r != null) { ret = r; break; } }
    else if (A.bolso) {
      const L = ligadas(), soMenu = ops.some(o => o.menu), lst = ops.map((o, i) => ({ o, i })).filter(q => soMenu ? q.o.menu : !L.has(q.o.k));   /* v54: com 'menu' marcado, o bolso só mostra o menu de verdade (lugares só andando até eles) */
      const items = lst.map(q => ({ label: q.o.label.replace(/^> /, ''), d: q.o.d, disabled: q.o.disabled })).concat([{ label: 'Continuar andando', d: '' }]);
      const j = await list({ x: -OXW() + Math.max(6, W - 170), y: 40, w: 160, title: 'Menu · ' + (d.nm.split(' · ')[0]), items, desc: n => items[n] && items[n].d, descY: 200, allowDisabled: true });
      if (j >= 0 && j < lst.length) { if (lst[j].o.disabled) { sfx('cancel'); await say('* ' + (lst[j].o.d || 'Agora não.')); } else { ret = lst[j].i; break; } }
    }
    else if (A.a && A.a.n && A.a.n.ks && opDe(A.a.n.ks) >= 0) { const n = A.a.n; n.pausa = 120; const r = await usarSpot({ ks: n.ks, nome: n.nome || '' }, opDe(n.ks)); if (r != null) { ret = r; break; } }
    else if (A.a && A.a.n) { const n = A.a.n; n.dir = [Math.sign(P.x - n.px), 0]; if (!n.dir[0]) n.dir = [0, Math.sign(P.y - n.py) || 1]; n.pausa = 120;
      if (typeof FALA_ESP12 !== 'undefined' && FALA_ESP12[n.id] && await FALA_ESP12[n.id]()) { cena3(draw, []); acao = null; ocupado = false; continue; }
      const F = FALA12[n.falas], L = F ? F() : ['...'], c = (G.flags.f12 = G.flags.f12 || {}), i = c[n.id] = ((c[n.id] || 0) + 1);
      const s = L[(i - 1) % L.length]; await say(s, n.p === 'santa' && WHO.santa ? 'santa' : 'n'); }
    else if (A.a && A.a.s) { const r = await usarSpot(A.a.s, A.a.i); if (r != null) { ret = r; break; } }
    cena3(draw, []); acao = null; ocupado = false;
  }
  CID12.pos[mk_] = [P.x, P.y]; CID12.ult[grupo] = mk_;
  return ret;
}
const NOME12 = { tico: 'Falar com o rapazinho', feira: 'Falar com a feirante', feira2: 'Falar com a feirante', velha: 'Falar com a senhora', crianca: 'Falar com a criança', lavadeira: 'Falar com a lavadeira', guarda: 'Falar com o guarda', poeta: 'Falar com o poeta', passante: 'Falar com o passante', pregoeiro: 'Ouvir o pregoeiro', dama: 'Falar com a dama', iolanda: 'Falar com a Iolanda', pescador: 'Falar com o pescador', bento: 'Falar com o Mestre Bento', santa: 'Falar com a Irmã', durgo: 'Falar com o Durgo', hilda: 'Falar com a Hilda', anao: 'Falar com o anão', anao2: 'Falar com o anão', anao3: 'Falar com a anã', sarca: 'Falar com a Sarça', dragaoP: 'Olhar o dragãozinho', dragaoP2: 'Olhar o dragãozinho' };
// o Juiz: uma montanha com um olho
function juiz12(o, t, cx, cy) {
  const x0 = o.x * 16 - cx, y0 = o.y * 16 - cy, w = o.w * 16, h = o.h * 16, R = ramp('#4a3a3a');
  bx.fillStyle = R[1]; bx.beginPath(); bx.moveTo(x0, y0 + h); bx.lineTo(x0 + w * 0.2, y0 + 10); bx.lineTo(x0 + w * 0.5, y0 - 6); bx.lineTo(x0 + w * 0.8, y0 + 8); bx.lineTo(x0 + w, y0 + h); bx.fill();
  bx.fillStyle = R[2]; bx.fillRect(x0 + w * 0.3, y0 + 14, w * 0.4, 4);
  const pisca = (t % 300) < 8, ex = x0 + w / 2, ey = y0 + h * 0.55; bx.fillStyle = '#1a0a08'; bx.fillRect(ex - 14, ey - 5, 28, 10);
  if (!pisca) { bx.fillStyle = '#ffb040'; bx.fillRect(ex - 12, ey - 3, 24, 6); bx.fillStyle = '#1a0a08'; bx.fillRect(ex - 2, ey - 3, 4, 6); }
}
// ---------- ligar: a lista das cidades vira o mapa ----------
function grupoTitulo12(title) { const s = String(title || ''); if (/^Auren\b/.test(s)) return 'auren'; if (/^Salgema\b/.test(s)) return 'salgema'; if (/^Fundo-de-Forja\b/.test(s)) return 'forja'; if (/^O Ninho do Norte\b/.test(s)) return 'ninho'; return null; }
{ const _list = list; list = function (o) {
  const g = o && !CID12.ativo ? grupoTitulo12(o.title) : null;
  if (g && Array.isArray(o.items) && o.items.length && o.items.every(it => it && it.k)) { CID12.ativo = true; return cidade12(g, o.items).finally(() => { CID12.ativo = false; }); }
  return _list.apply(this, arguments); }; }
// Auren pelo Vão (depois do Cap. 3): mercado, a cidade e (depois do Cap. 5) o campanário do Sino — num menu só
visitaAuren6 = async function () {
  cena3(t => bgAurenRua3(t), [atorEu(100, 178), atorLume3(134, 174)]); await fadeIn(14);
  if (!G.flags.aurenVao6) { G.flags.aurenVao6 = true; await say('* Vocês saem de um beco atrás de uma padaria de Auren. Uma senhora derruba um saco de farinha. Ninguém mais viu. Ela vai contar para todo mundo.'); }
  for (;;) {
    const rel = (G.flags.rel6 && G.flags.rel6.auren) || 0, fator = 1 - rel * 0.1, pr = { frasco: Math.round(55 * fator), tinta: Math.round(38 * fator) };
    const ops = [{ k: 'mercado', label: 'Mercado de Auren', d: 'Frasco ' + pr.frasco + 'c, Tinta ' + pr.tinta + 'c (o preço muda com o que Auren acha do seu território).' }, { k: 'ouvir', label: 'Ouvir a cidade', d: 'O que se diz nas esquinas.' }];
    if (G.flags.c5Fim3 && !G.flags.sinoFim11 && typeof campanarioSino11 === 'function') ops.push({ k: 'sino', label: 'O campanário', d: G.flags.sinoVisto11 ? 'Às três da manhã. O Sino espera. SUPER-CHEFE opcional.' : 'A torre do sino rachado. ' + (G.flags.c3SinoLido3 ? 'Ele perguntou por você.' : 'Dizem que ele pigarreia.') });
    else ops.push({ k: 'sinoV', label: 'O campanário', d: G.flags.sinoFim11 ? 'A torre vazia. O sino mora no vale agora.' : 'A torre do sino velho. Fechada.', disabled: true });
    ops.push({ k: 'volta', label: 'Voltar pelo Vão', d: '' });
    const i = await list({ x: -OXW() + Math.max(6, W - 180), y: 50, w: 170, title: 'Auren · ' + horaFmt3(), items: ops, desc: n => ops[n] && ops[n].d, descY: 200 });
    const k = i < 0 ? 'volta' : ops[i].k; if (k === 'volta') break;
    if (k === 'ouvir') { const L = ['* "Dizem que o baú do cartaz tem uma casa com dentes." "Dizem que tem um DRAGÃO." "Dizem que a casa é o dragão."', '* Um pregoeiro lê um aviso da Coroa: recompensa por informação sobre "dobradores de espaço não registrados". Ele olha para você. Você é um baú. Ele segue lendo.', '* Na feira, uma criança vende desenhos de baú a dois cobres. Os dentes estão errados. Você compra um.']; G.flags.ouvir12 = ((G.flags.ouvir12 || 0) + 1); await say(L[(G.flags.ouvir12 - 1) % L.length]); }
    if (k === 'sino') { await campanarioSino11(); continue; }
    if (k === 'mercado') {
      const os = [{ k: 'frasco', label: 'Frasco de Âmbar', right: pr.frasco + 'c' }, { k: 'tinta', label: 'Tinta de Superfície', right: pr.tinta + 'c' }];
      const j = await list({ x: -OXW() + Math.max(6, W - 180), y: 50, w: 170, title: 'Mercado (' + (G.cobres3 || 0) + 'c)', items: os });
      if (j < 0) continue; const it = os[j].k, c = pr[it]; if ((G.cobres3 || 0) < c) { sfx('cancel'); await say('* Falta cobre.'); continue; }
      G.cobres3 -= c; const I = itens3(); I[it] = (I[it] || 0) + 1; sfx('item'); await say('* Comprado: ' + os[j].label + '.');
    }
  }
  await fadeOut(10);
};
VIAGEM6.auren.run = () => visitaAuren6();
