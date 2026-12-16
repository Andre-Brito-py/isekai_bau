// ================= T3: GENTE DAS CIDADES COM ROTINA (v13.3) =================
// Pedido do usuário: "os moradores de Auren estão com uma animação muito esquisita, andando se arrastando pra lá e pra cá,
// alguns até de costas; no jogo da T2 eles eram muito mais elaborados, com rotinas, animações certinhas" + "só o Tiago tem
// animação parado, adicione nos outros também".
//  - O GERADOR DE MORADORES DA T2 volta (humanoFrame, de arte_mundo.js da T2: frente/costas/lado, 2 quadros, cabelo, chapéu,
//    avental, casaco, barba), com as mesmas pessoas da T2 em Auren (Iolanda de cabelo branco e óculos, o Tico de boné, o guarda
//    de chapéu, as feirantes...). Reduzidos para a altura dos heróis (reduz10). Os de lado são espelhados para olhar à direita.
//  - ROTINAS (como na T2): cada morador tem uma lista [x, y, ação, quadros, direção]; anda até lá pelo caminho mais curto
//    (BFS na grade), virado para onde anda, com passo de 4 quadros; chegando, FAZ a ação (varrer, vender, martelar, pescar, ler,
//    varal, rezar, vigiar, sentar, brincar, pregar, carregar...) com o objeto na mão. Se o baú está no caminho, espera ("...").
//    Quem tem "casa" some de noite (21h às 6h). Olham para o baú quando ele chega perto. Balões curtos de vez em quando.
//  - PARADOS RESPIRAM: Lume, a forma humana e Rita/Tiago de lado ganham um respiro (os ombros sobem 1 px).
function humanoFrame13(o, view, fr) {
  const H = o.h || 48, W = 24, P = new Pix(W, H + 2);
  const skin = ramp(o.skin || '#e0a878'), hair = ramp(o.hair || '#4a2a1a'), top = ramp(o.top || '#5a7a9a'), bot = ramp(o.bottom || '#3a3a4a');
  const cx = 12, s = H / 48, side = view === 's', back = view === 'b';
  const Y = v => Math.round(v * s);
  const bob = fr ? 1 : 0;
  // pernas e sapatos
  const legT = Y(33), legB = H - 1;
  const lx = side ? [cx - 1, cx + 1] : [cx - 3, cx + 1];
  for (const [i, x0] of lx.entries()) for (let y = legT; y <= legB - 2; y++) for (let x = x0; x < x0 + 3; x++) P.p(x + (side && fr && i ? 1 : 0), y, P.tone(bot, 0.5 - (x - x0) * 0.1, x, y));
  for (const x0 of lx) P.rect(x0 - (side ? 0 : 0), legB - 1, side ? 4 : 3, 2, '#2a1e1a');
  // tronco
  const tT = Y(17) + bob, tB = Y(34);
  for (let y = tT; y <= tB; y++) { const half = side ? 3 : 5 + (y > tT + 3 ? 1 : 0) - (y > tB - 2 ? 1 : 0); for (let x = cx - half; x <= cx + half - (side ? 0 : 1); x++) P.p(x, y, P.tone(top, 0.62 - (x - cx + half) / (half * 2) * 0.35 - (y - tT) / 60, x, y)); }
  if (o.apron && !back) for (let y = tT + 6; y <= tB + 2; y++) for (let x = cx - 3; x <= cx + 2 - (side ? 2 : 0); x++) P.p(x, y, P.tone(ramp(o.apron), 0.7 - (y - tT) / 40, x, y));
  if (o.coat) for (let y = tT; y <= tB + Y(8); y++) { const half = side ? 4 : 6; for (let x = cx - half; x <= cx + half - (side ? 0 : 1); x++) if (!(view === 'f' && Math.abs(x - cx + 0.5) < 1.5 && y > tT + 4)) P.p(x, y, P.tone(ramp(o.coat), 0.55 - (x - cx + half) / (half * 2) * 0.35, x, y)); }
  // braços
  const armC = o.coat ? ramp(o.coat) : top;
  if (side) { for (let y = tT + 1; y <= tT + Y(12); y++) P.p(cx + (fr ? 1 : 0), y, P.tone(armC, 0.4, cx, y)); P.p(cx + (fr ? 1 : 0), tT + Y(13), skin[2]); }
  else for (const ax of [cx - 7, cx + 6]) { for (let y = tT + 1; y <= tT + Y(12); y++) { P.p(ax, y, P.tone(armC, 0.5, ax, y)); P.p(ax + (ax < cx ? 1 : -1), y, P.tone(armC, 0.35, ax, y)); } P.p(ax, tT + Y(13), skin[2]); P.p(ax + (ax < cx ? 1 : -1), tT + Y(13), skin[1]); }
  // cabeça
  const hcY = Y(10) + bob, hr = Math.max(5, Math.round(6 * s));
  P.ball(cx + (side ? -1 : 0), hcY, hr, hr + 1, skin);
  P.rect(cx - 1, hcY + hr, 3, 2, skin[1]);                                                   // pescoço
  // cabelo
  const hs = o.hairStyle || 'curto';
  if (hs !== 'careca') {
    P.ball(cx + (side ? 0 : 0), hcY - 2, hr + 1, hr, hair, { clip: (x, y) => back || y < hcY - 1 || (side ? x > cx + 1 : Math.abs(x - cx + 0.5) > hr - 1) });
    if (hs === 'longo') for (let y = hcY; y < hcY + Y(12); y++) for (let x = cx - hr - 1; x <= cx + hr; x++) if (back || (side ? x > cx + 1 : Math.abs(x - cx + 0.5) > hr - 2)) P.p(x, y, P.tone(hair, 0.4 - (y - hcY) / 40, x, y));
    if (hs === 'coque') P.ball(cx + (side ? 3 : 0), hcY - hr - 1, 3, 3, hair);
  }
  if (o.hat) { const hc = ramp(o.hat); P.poly([[cx - hr - 3, hcY - 3], [cx + hr + 3, hcY - 3], [cx + hr + 1, hcY - 1], [cx - hr - 1, hcY - 1]], (x, y) => P.tone(hc, 0.55, x, y)); P.ball(cx, hcY - 5, hr - 1, 3, hc, { clip: (x, y) => y < hcY - 3 }); }
  // rosto
  if (view === 'f') { P.p(cx - 3, hcY + 1, '#2a1a1a'); P.p(cx + 2, hcY + 1, '#2a1a1a'); P.p(cx - 3, hcY, '#ffffff'); P.p(cx - 1, hcY + 4, skin[0]); P.p(cx, hcY + 4, skin[0]); if (o.beard) for (let x = cx - 3; x <= cx + 2; x++) { P.p(x, hcY + 4, hair[2]); P.p(x, hcY + 5, hair[1]); } }
  if (side) { P.p(cx - 4, hcY, '#2a1a1a'); P.p(cx - 4, hcY + 1, '#2a1a1a'); P.p(cx - 5, hcY - 2, hair[1]); P.p(cx - 4, hcY - 2, hair[1]); P.p(cx - 7, hcY + 1, skin[2]); P.p(cx - 7, hcY + 2, skin[1]); P.p(cx - 5, hcY + 4, skin[0]); P.p(cx, hcY + 1, skin[1]); if (o.beard) for (let y = hcY + 3; y <= hcY + 5; y++) for (let x = cx - 6; x <= cx - 1; x++) P.p(x, y, hair[1]); }
  if (o.extra) o.extra(P, { view, fr, cx, hcY, tT, tB, s, H });
  return P.outline().canvas();
}
const HUM13 = {
  tico: { h: 40, skin: '#c8906a', hair: '#2a1a1a', top: '#4a4a5a', bottom: '#2a2a34', hat: '#2a2a30' },
  iolanda: { h: 44, skin: '#e0b090', hair: '#e8e4e0', hairStyle: 'coque', top: '#5a4a7a', bottom: '#3a3048',
    extra: (P, o) => { if (o.view === 'f') { P.rect(o.cx - 5, o.hcY, 4, 3, '#2a2038'); P.rect(o.cx + 1, o.hcY, 4, 3, '#2a2038'); P.rect(o.cx - 4, o.hcY + 1, 2, 1, '#d8e8f0'); P.rect(o.cx + 2, o.hcY + 1, 2, 1, '#d8e8f0'); } } },
  poeta: { h: 50, skin: '#d8a888', hair: '#6a3a2a', hairStyle: 'longo', top: '#3a5a6a', bottom: '#2a2a3a', coat: '#4a3a5a' },
  guarda: { h: 50, skin: '#c8906a', hair: '#3a2a1a', top: '#8a90b8', bottom: '#3a3a52', hat: '#c84a7a' },
  feira: { h: 47, skin: '#d8a078', hair: '#8a4a2a', top: '#4a8a6a', bottom: '#3a3040', apron: '#e8dcc0' },
  feira2: { h: 49, skin: '#8a5a3a', hair: '#1a1a1a', top: '#c84a4a', bottom: '#2a2a3a', hat: '#e8c070' },
  crianca: { h: 33, skin: '#d8a078', hair: '#5a3a1a', top: '#e8c040', bottom: '#3a4a8a' },
  velha: { h: 43, skin: '#c89070', hair: '#d8d4d0', hairStyle: 'coque', top: '#6a3a4a', bottom: '#3a2a3a' },
  lavadeira: { h: 46, skin: '#8a5a3a', hair: '#1a1a1a', hairStyle: 'longo', top: '#5a9ab8', bottom: '#e8dcc0' },
  passante: { h: 50, skin: '#8a5a3a', hair: '#1a1a1a', top: '#4a7aa8', bottom: '#2a2a3a', hat: '#3a3a4a' },
  pregoeiro: { h: 49, skin: '#c8906a', hair: '#9a9a9a', top: '#a8803a', bottom: '#3a3048', beard: true, hat: '#8a2a2a', coat: '#6a2a2a' },
  dama: { h: 46, skin: '#e0b090', hair: '#e8c070', hairStyle: 'longo', top: '#8a6ab8', bottom: '#4a3a5a', coat: '#6a4a8a' },
  pescador: { h: 48, skin: '#a8704a', hair: '#3a2a1a', top: '#3a6a8a', bottom: '#3a3a4a', beard: true, hat: '#c8a060' },
  bento: { h: 48, skin: '#c8906a', hair: '#e8e8ec', hairStyle: 'careca', beard: true, top: '#2a3a5a', bottom: '#2a2a3a', coat: '#1a2a4a' },
  durgo: { h: 38, skin: '#c8906a', hair: '#2a1a14', beard: true, top: '#5a2a1a', bottom: '#3a2a22', apron: '#8a5a3a' },
  hilda: { h: 36, skin: '#e0b090', hair: '#f0f0f4', hairStyle: 'longo', top: '#4a5a3a', bottom: '#3a3a2a', apron: '#6a5a40' },
  anao: { h: 37, skin: '#c8906a', hair: '#8a3a1a', beard: true, top: '#4a3a2a', bottom: '#3a2a22', apron: '#6a4a30' },
  anao2: { h: 37, skin: '#e0b090', hair: '#6a6a6a', beard: true, top: '#3a4a5a', bottom: '#2a2a3a' },
  anao3: { h: 35, skin: '#a8704a', hair: '#2a1a14', hairStyle: 'coque', top: '#5a2a2a', bottom: '#3a2a2a', apron: '#c8a878' }
};
const HC13 = {};
function humano13(k) { if (HC13[k]) return HC13[k]; const o = HUM13[k] || HUM13.passante, out = { f: [], b: [], s: [] };
  for (const v of ['f', 'b', 's']) for (let fr = 0; fr < 2; fr++) { let c = humanoFrame13(o, v, fr);
    if (v === 's') { const m = mk(c.width, c.height), g = m.getContext('2d'); g.scale(-1, 1); g.drawImage(c, -c.width, 0); c = m; }   // lado olhando para a DIREITA
    out[v].push(c); }
  return HC13[k] = out; }
const ESC_H13 = 0.62;
function fimH13(c) { const r = reduz10(c, ESC_H13); if (r) r._esq = false; return r; }
// respiro: cabeça e ombros sobem 1 px (quadro "inspira")
const RESP13 = new Map();
function respira13(c) { if (!c) return c; let r = RESP13.get(c); if (r) return r; const w = c.width, h = c.height, src = c.getContext('2d').getImageData(0, 0, w, h);
  let y0 = h; for (let i = 0; i < w * h; i++) if (src.data[i * 4 + 3]) { y0 = Math.floor(i / w); break; }
  const corte = Math.round(y0 + (h - y0) * 0.45), o = mk(w, h), x = o.getContext('2d'); x.putImageData(src, 0, 0);
  x.clearRect(0, 0, w, corte); const top = mk(w, corte), tg = top.getContext('2d'); tg.putImageData(src, 0, 0); x.drawImage(top, 0, -1);
  for (const k of ['_esq', '_nativo']) if (c[k] !== undefined) o[k] = c[k]; RESP13.set(c, o); return o; }
const inspira13 = (u) => Math.floor((FRAME + (u && u.x ? u.x * 17 : 0)) / 34) % 3 === 1;
{ const _sl = sprLume3; sprLume3 = function (t, st, u) { const c = _sl.apply(this, arguments); return (u && !u.andando && !st && inspira13(u)) ? respira13(c) : c; }; }
{ const _sh = sprHumano3; sprHumano3 = function (t, st, u) { const c = _sh.apply(this, arguments); return (u && !u.andando && !st && inspira13(u)) ? respira13(c) : c; }; }
{ const _vv = vistaVelha13; vistaVelha13 = function (k, u, t) { const r = _vv.apply(this, arguments); if (r && r.lado && !(u && u.andando)) { const S = IMG.spf[k].s; r.c = inspira13(u) ? respira13(S[0]) : S[0]; } return r; }; }

// ---------- desenho dos moradores ----------
{ const _sg = sprGente12; sprGente12 = function (n, t) {
  if (!HUM13[n.p]) return _sg.apply(this, arguments);
  const H = humano13(n.p), v = n.dir[1] < 0 && !n.dir[0] ? 'b' : n.dir[1] > 0 && !n.dir[0] ? 'f' : 's';
  if (n.mov) return fimH13(passo13(H[v][0], Math.floor((n.passo || 0) / 5) % 4, v === 's'));
  if (n.acao === 'sentar' || n.acao === 'remendar') return fimH13(H.f[1]);
  return fimH13(H[v][(Math.floor((t + (n.fase || 0)) / 30) % 3 === 1) ? 1 : 0]);
}; }
// ---------- rotinas ----------
const SOL13 = (d, x, y) => x < 0 || y < 0 || x >= d.w || y >= d.h || SOLIDO12.has(tile12(d, x, y));
function caminho13(d, x0, y0, x1, y1) { if (x0 === x1 && y0 === y1) return []; const W0 = d.w, prev = new Map([[y0 * W0 + x0, -1]]), q = [[x0, y0]];
  while (q.length) { const [x, y] = q.shift(); if (x === x1 && y === y1) break; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const a = x + dx, b = y + dy, k = b * W0 + a; if (SOL13(d, a, b) || prev.has(k)) continue; prev.set(k, y * W0 + x); q.push([a, b]); } }
  const L = []; let k = y1 * W0 + x1; if (!prev.has(k)) return null; while (k !== y0 * W0 + x0) { L.unshift([k % W0, Math.floor(k / W0)]); k = prev.get(k); } return L; }
const DIRV13 = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
const casaHora13 = () => { const h = ((hora3() % 1440) + 1440) % 1440 / 60; return h >= 21 || h < 6; };
{ const _np = npcs12; npcs12 = function (d) { const L = _np.apply(this, arguments); for (const n of L) { n.ri = 0; n.fase = (n.id.length * 13) % 30; n.passo = 0; if (n.rot) { const r = n.rot[0]; n.dir = DIRV13[r[4]] || [0, 1]; } } return L; }; }
npcAnda12 = function (n, todos) {
  const d = CID12.d, P = CID12.P; if (!d) return;
  n.some = !!(n.casa && casaHora13());
  if (n.some || !n.rot || UI.top()) { n.mov = false; return; }
  const ptx = P ? Math.floor(P.x / 16) : -9, pty = P ? Math.floor((P.y - 2) / 16) : -9, tx = Math.floor(n.px / 16), ty = Math.floor((n.py - 2) / 16);
  // fazendo a ação
  if (n.acaoT > 0) { n.acaoT--; n.mov = false; n.bob = BOB13[n.acao] ? BOB13[n.acao](FRAME + n.fase) : 0;
    const perto = P && Math.abs(P.x - n.px) < 30 && Math.abs(P.y - n.py) < 26;
    if (perto && ['olhar', 'vender', 'pregar', 'vigiar', 'conversar', 'contar', 'ler'].includes(n.acao)) n.dir = Math.abs(P.x - n.px) > Math.abs(P.y - n.py) ? [Math.sign(P.x - n.px), 0] : [0, Math.sign(P.y - n.py) || 1];
    else if (n.acaoDir) n.dir = n.acaoDir.slice();
    if (n.acaoT === 0) { n.acao = null; n.bob = 0; n.ri = (n.ri + 1) % n.rot.length; n.cam = null; }
    return; }
  if (n.pausa > 0) { n.pausa--; n.mov = false; return; }
  const r = n.rot[n.ri]; if (!r) return;
  // a caminho
  if (n.alvoPx == null) {
    if (tx === r[0] && ty === r[1] && Math.abs(n.px - (r[0] * 16 + 8)) < 1 && Math.abs(n.py - (r[1] * 16 + 14)) < 1) { n.acao = r[2]; n.acaoT = r[3]; n.acaoDir = DIRV13[r[4]] || [0, 1]; n.dir = n.acaoDir.slice(); n.mov = false; return; }
    if (!n.cam) n.cam = caminho13(d, tx, ty, r[0], r[1]) || [];
    if (!n.cam.length) { n.ri = (n.ri + 1) % n.rot.length; n.cam = null; n.pausa = 30; return; }
    const [ax, ay] = n.cam[0];
    if ((ax === ptx && ay === pty) || todos.some(o => o !== n && !o.some && Math.floor(o.px / 16) === ax && Math.floor((o.py - 2) / 16) === ay)) {   // alguém no caminho
      n.preso = (n.preso || 0) + 1; n.mov = false; if (n.preso === 40) bal13(n, '...', 70); if (n.preso > 160) { n.preso = 0; n.cam = null; n.ri = (n.ri + 1) % n.rot.length; } return; }
    n.preso = 0; n.cam.shift(); n.alvoPx = ax * 16 + 8; n.alvoPy = ay * 16 + 14; n.dir = [Math.sign(ax - tx), Math.sign(ay - ty)]; if (n.dir[0]) n.dir[1] = 0;
  }
  const v = n.p === 'crianca' ? 0.75 : HUM13[n.p] && HUM13[n.p].h < 40 ? 0.5 : 0.6, dx = n.alvoPx - n.px, dy = n.alvoPy - n.py;
  n.mov = true; n.passo = (n.passo || 0) + 1;
  if (Math.abs(dx) <= v && Math.abs(dy) <= v) { n.px = n.alvoPx; n.py = n.alvoPy; n.alvoPx = null; if (!n.cam || !n.cam.length) n.mov = false; return; }
  if (Math.abs(dx) > v) n.px += Math.sign(dx) * v; else n.px = n.alvoPx;
  if (Math.abs(dy) > v) n.py += Math.sign(dy) * v; else n.py = n.alvoPy;
};
const BOB13 = { varrer: t => Math.floor(t / 10) % 2, limpar: t => Math.floor(t / 12) % 2, arrumar: t => Math.floor(t / 14) % 2, martelar: t => (t % 24 < 6 ? 1 : 0), brincar: t => -Math.round(Math.abs(Math.sin(t / 7)) * 4), sentar: () => 3, remendar: () => 3, rezar: t => Math.floor(t / 40) % 2, carregar: () => 0 };
// objetos na mão e sinais das ações
function npcDraw12(n, c, sx, sy, t) {
  if (n.some) return; const a = n.acao, top = sy - c.height, fx = n.dir[0] || 1, mx = sx + (n.dir[0] ? fx * 4 : 4), my = top + Math.round(c.height * 0.55);
  const R = (x, y, w, h, col) => { bx.fillStyle = col; bx.fillRect(Math.round(x), Math.round(y), w, h); };
  if (a === 'varrer') { const o = Math.floor((t + n.fase) / 10) % 2 ? 2 : -1; R(mx, my, 1, 10, '#7a5a3a'); R(mx - 2 + o, my + 9, 5, 2, '#c8a860'); }
  else if (a === 'martelar') { const up = (t + n.fase) % 24 < 8; R(mx + fx * 2, up ? my - 6 : my - 1, 1, 5, '#6a4a30'); R(mx + fx * 2 - 1, up ? my - 7 : my + 3, 4, 2, '#8a8a96'); if ((t + n.fase) % 24 === 8) for (let i = 0; i < 3; i++) poeira3(sx + fx * 9 + (CID12.P ? 0 : 0), sy - 4, 1, '#ffd060', { v: 1 }); }
  else if (a === 'pescar') { R(mx, my - 6, 1, 8, '#6a4a30'); bx.strokeStyle = 'rgba(230,230,240,0.7)'; bx.beginPath(); bx.moveTo(mx + 0.5, my - 6); bx.lineTo(mx + fx * 14, my - 10); bx.lineTo(mx + fx * 18, sy + 6 + Math.sin(t / 20) * 1.5); bx.stroke(); }
  else if (a === 'ler') { R(sx - 3, my - 1, 6, 4, '#6a3a22'); R(sx - 2, my - 1, 2, 3, '#f0ece0'); R(sx + 1, my - 1, 2, 3, '#f0ece0'); }
  else if (a === 'varal') { const sw = Math.sin((t + n.fase) / 18) * 1.5; R(sx - 6 + sw, top - 3, 5, 5, '#e8a0b0'); R(sx + 1 + sw, top - 2, 5, 4, '#a0c8e8'); R(sx - 8, top - 4, 16, 1, '#d8d0c0'); }
  else if (a === 'vigiar') { R(sx + 6, top - 4, 1, c.height + 2, '#7a6a5a'); R(sx + 5, top - 7, 3, 3, '#c8c8d0'); }
  else if (a === 'carregar') { R(sx - 4, top - 6, 8, 6, '#8a5a2a'); R(sx - 4, top - 6, 8, 1, '#a87a4a'); }
  else if (a === 'sentar' || a === 'remendar') { R(sx - 5, sy - 3, 10, 3, '#6a4a30'); if (a === 'remendar') { R(sx - 6, sy - 9, 12, 4, 'rgba(200,190,160,0.8)'); } }
  else if (a === 'rezar' && Math.floor((t + n.fase) / 40) % 2) { luz3(sx, top + 6, 12, '#ffe8a0', 0.25); }
  else if (a === 'pregar') { R(sx - 4, my - 4, 8, 6, '#e8dcc0'); R(sx - 3, my - 3, 6, 1, '#6a5a4a'); R(sx - 3, my - 1, 5, 1, '#6a5a4a'); }
  else if (a === 'brincar' && (t + n.fase) % 120 < 2) bal13(n, ['Nhac!', 'Hehe!', 'Pega!'][Math.floor(t / 120) % 3], 60);
  if (n.bal && n.bal.t > 0) { n.bal.t--; n.balY = top; }
}
// balões curtos (no fim do quadro, por cima de tudo, sem cobrir o HUD)
const FALA_BAL13 = { feira: ['Olha a maçã!', 'Batata fresca!', 'Bom preço!'], feira2: ['Leva duas!', 'Fresquinho!'], pasteleira: ['Pastel quentinho!'], pregoeiro: ['Ouçam! Ouçam!', 'Ordem da Coroa!'], guarda: ['Circulando.', 'Hm.'], tico: ['Onze... doze...', 'Psiu!'],
  poeta: ['Ó canal...', 'Rima com...'], lavadeira: ['La-la-la...'], velha: ['Hm.', 'Ai, as costas...'], dama: ['Que calor.', 'Pois é.'], passante: ['Bom dia.', 'Tá atrasado...'], iolanda: ['Hmpf.', 'Lápis, não caneta.'],
  santa: ['Amém.'], bento: ['Tudo calmo.', 'Vento sul.'], pescador: ['Peixe bom hoje.', 'Shh, ele morde.'], durgo: ['Esquenta!'], hilda: ['Mais forte!'], anao: ['Hmpf.', 'Pedra boa.'], anao2: ['Hmpf.'], anao3: ['Pó, pó...'], crianca: ['Nhac nhac!'] };
function bal13(n, s, dur = 150) { n.bal = { s, t: dur }; }
function depois12(cx, cy, t, npcs) {
  if (UI.top()) return; let ativos = 0; const feitos = [];
  for (const n of npcs) {
    if (n.some) continue; const sx = n.px - cx, sy = n.py - cy, vis = sx > 0 && sx < W && sy > 20 && sy < H;
    if (vis && (!n.bal || n.bal.t <= 0) && Math.random() < 0.0016) { const L = FALA_BAL13[n.id === 'pasteleira' ? 'pasteleira' : n.p]; if (L) bal13(n, L[Math.floor(Math.random() * L.length)]); }
    if (!n.bal || n.bal.t <= 0 || !vis || ativos >= 3) continue;
    const s = cabe7(n.bal.s, 150), w = lineW(rich(s)) + 8, by = Math.max(22, Math.round((n.balY != null ? n.balY : n.py - 34) - cy - 15)), bxp = Math.max(2, Math.min(W - w - 2, Math.round(sx - w / 2)));
    if (feitos.some(([a, b, c]) => bxp < a + c + 3 && bxp + w + 3 > a && Math.abs(by - b) < 15)) { n.bal.t = 0; continue; } feitos.push([bxp, by, w]); ativos++;
    bx.fillStyle = 'rgba(250,246,236,0.94)'; bx.fillRect(bxp, by, w, 12); bx.fillStyle = '#3a3040'; bx.fillRect(bxp, by + 12, w, 1); bx.fillStyle = 'rgba(250,246,236,0.94)'; bx.fillRect(Math.round(sx) - 1, by + 12, 3, 2);
    txt(s, bxp + 4, by + 1, { col: '#2a2030' });
  }
}
