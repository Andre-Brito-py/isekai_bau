// ================= T3: AS HORAS DO DIA NA LUTA (v0.5) =================
// Pedido do usuário: "lembre-se da mecânica de horas do jogo; as arenas devem ter temática de noite em lutas noturnas, e
// claras em lutas de dia". Da T2 (tempo2.js): relógio G.hora em minutos; fases madrugada/amanhecer/manhã/tarde/
// entardecer/noite; À NOITE a Lume vira LUSTRE (mais magia e fogo, menos vida, ilumina), bichos ficam mais bravos
// (ATQ +10%) e caçadores enxergam menos (mas carregam lanterna).
// Na grade:
//  - LUZ DE VERDADE À NOITE: a escuridão cobre a arena e só some em volta de LUZES (o Lustre da Lume, fogo no capim,
//    portais, lanternas dos caçadores, círculos). Inimigo fora da luz vira SILHUETA.
//  - De longe no escuro: golpes e círculos à distância perdem 1 de alcance se o alvo não estiver iluminado.
//  - Céu e fundo mudam: estrelas e lua à noite; laranja no entardecer; azul frio na madrugada; névoa no amanhecer.
//  - O relógio anda: cada rodada de luta passa 2 minutos (G.hora3).
function hora3() { return G.hora3 ?? 9 * 60; }
function fase3(h = hora3()) { h = ((h % 1440) + 1440) % 1440; return h < 5 * 60 ? 'madrugada' : h < 7 * 60 ? 'amanhecer' : h < 12 * 60 ? 'manha' : h < 17.5 * 60 ? 'tarde' : h < 19 * 60 ? 'entardecer' : 'noite'; }
const escuro3 = () => AR && (AR.fase === 'noite' || AR.fase === 'madrugada');
const lustreOk3 = () => !!((G.flags && G.flags.lumeNoite) || (G.her2 && G.her2.flags && G.her2.flags.lumeNoite) || (G.her2 && G.her2.padrao));
{ const _a3 = arena3; arena3 = function (cfg) {
  const h = cfg.hora ?? hora3(); const f = fase3(h);
  const p = _a3.apply(this, arguments);
  if (AR) {
    AR.fase = f; AR.hora = h;
    if (escuro3()) {
      for (const u of AR.u) {
        if (u.id === 'lume' && u.lado === 'p' && lustreOk3()) { u.lustre = true; u.atkM = Math.round(u.atkM * 1.3); u.mhp = u.hp = Math.round(u.mhp * 0.8); u.nome = 'Lume (Lustre)'; u.spr = sprLustre3; }
        if (u.lado === 'e' && u.id === 'cao') u.atkF = Math.round(u.atkF * 1.1);
        if (u.lado === 'e' && (u.id === 'cacador' || u.id === 'besteiro')) u.lanterna = true;
      }
      if (!G.flags.tutNoite3) { G.flags.tutNoite3 = true; AR.tutNoite = true; }
    }
  }
  return p.then(r => { G.hora3 = (h + (AR ? AR.rodada : 0) * 2) % 1440; return r; });
}; }
function sprLustre3(t, st, u) { const L = IMG.sp.lume; if (L && L.length) { const c = L[Math.floor(t / 10) % L.length]; return c; } return sprLume3(t, st, u); }
{ const _r = resDe3; resDe3 = function (u, t) { let r = _r.apply(this, arguments); if (u.lustre && t === 'brasa') r = 100; if (u.lustre && t === 'geada') r -= 25; return clamp(r, -100, 100); }; }
// fontes de luz (casa x,y em pixels de tela + raio)
function luzes3() {
  const L = [];
  for (const u of AR.u) if (u.hp > 0) {
    if (u.lustre) L.push([cxu(u), cyu(u) - 14, 78, '#ffcf6a']);
    else if (u.id === 'lume') L.push([cxu(u), cyu(u) - 18, 34, '#ffcf6a']); // a chama da cabeça
    else if (u.lanterna) L.push([cxu(u) + u.dir[0] * 4, cyu(u) - 10, 34, '#a8d8ff']);
    else if (u.lado === 'p') L.push([cxu(u), cyu(u) - 8, 18, '#ffffff']);
    else L.push([cxu(u), cyu(u) - 8, 8, '#ffffff']);
  }
  for (const k in AR.fogo || {}) { const [x, y] = k.split(',').map(Number); L.push([cx3(x), pyc(x, y) - 4, 44, '#ff8a40']); }
  for (const p of AR.portais || []) for (const c of [p.a, p.b]) L.push([cx3(c.x), pyc(c.x, c.y) - 4, 24, '#c890ff']);
  for (const f of AR.fx || []) if (f.k === 'circ' || f.k === 'sigilo') { const X = f.casas ? cx3(f.casas[0][0]) : f.x, Y = f.casas ? pyc(f.casas[0][0], f.casas[0][1]) : f.y; L.push([X, Y, 40, f.c || '#ffffff']); }
  for (const mn of AR.minas || []) L.push([cx3(mn.x), pyc(mn.x, mn.y), 12, '#ffffff']);
  return L;
}
function iluminado3(x, y) { if (!escuro3()) return true; const X = cx3(x), Y = pyc(x, y) - 6; return luzes3().some(([lx, ly, r]) => Math.hypot(lx - X, ly - Y) < r * 0.8); }
// de longe no escuro: -1 de alcance se o alvo não está na luz
{ const _pa = podeAtingir3; podeAtingir3 = function (u, x, y, arma) {
  if (!_pa.apply(this, arguments)) return false;
  if (escuro3() && ad(u, { x, y }) > 1 && !iluminado3(x, y)) { const A = arma || armaDe(u); return ad(u, { x, y }) <= alcanceMax3(u, A, { x, y }) - 1; }
  return true;
}; }
{ const _pl = podeLancar3; podeLancar3 = function (u, p, x, y) {
  if (!_pl.apply(this, arguments)) return false;
  const F = FORMA3G[p.f];
  if (escuro3() && !F.coro && !F.linha && !F.aliado && ad(u, { x, y }) > 1 && !iluminado3(x, y)) return ad(u, { x, y }) <= F.alc[1] - 1 + (alt3(u.x, u.y) > alt3(x, y) ? 1 : 0);
  return true;
}; }
// céu e fundo por fase
{ const _fa = fundoArena3; fundoArena3 = function (t) {
  const f = AR && AR.fase; if (!f || f === 'manha') return _fa.apply(this, arguments);
  const C = { tarde: ['#6a8ac8', '#f0c890'], entardecer: ['#5a4a8a', '#ff9a60'], noite: ['#080a1e', '#1a1a3a'], madrugada: ['#0a0c22', '#22264a'], amanhecer: ['#6a7ab0', '#f4c0a0'] }[f];
  const g = bx.createLinearGradient(0, 0, 0, GY + 20); g.addColorStop(0, C[0]); g.addColorStop(1, C[1]); bx.fillStyle = g; bx.fillRect(0, 0, W, GY + 20);
  if (f === 'noite' || f === 'madrugada') { for (let i = 0; i < W / 4; i++) { bx.fillStyle = `rgba(220,210,255,${0.3 + ((Math.sin(t / 25 + i) + 1) / 2) * 0.5})`; bx.fillRect(hash(i, 1, 4) % W, hash(i, 2, 4) % Math.max(10, GY + 10), 1, 1); } bx.fillStyle = '#f4f0dc'; bx.beginPath(); bx.arc(W * 0.8, 14, 6, 0, 7); bx.fill(); bx.fillStyle = C[0]; bx.beginPath(); bx.arc(W * 0.8 + 3, 12, 5, 0, 7); bx.fill(); }
  const morro = f === 'noite' || f === 'madrugada' ? '#141a2e' : f === 'entardecer' ? '#4a3a6a' : '#7a8ab0';
  bx.fillStyle = morro; for (let x = 0; x < W; x++) { const h = 14 + Math.sin(x / 31) * 6; bx.fillRect(x, GY + 4 - h, 1, h); }
  bx.fillStyle = f === 'noite' || f === 'madrugada' ? '#1a2a22' : '#3a5a3a'; for (let x = 0; x < W; x++) { const h = 8 + Math.sin(x / 13 + 2) * 3; bx.fillRect(x, GY + 8 - h, 1, h + 4); }
  bx.fillStyle = '#2a4a30'; bx.fillRect(0, GY + 8, W, H);
}; }
// a camada de luz: escuridão com buracos nas luzes (desenhada antes da interface)
const NOITE3 = { c: null };
function noiteArena3(t) {
  if (!AR || !AR.fase) return;
  const f = AR.fase;
  if (f === 'tarde') { bx.fillStyle = 'rgba(255,170,90,0.07)'; bx.fillRect(0, 0, W, H); return; }
  if (f === 'entardecer') { bx.fillStyle = 'rgba(255,120,70,0.16)'; bx.fillRect(0, 0, W, H); bx.fillStyle = 'rgba(60,30,90,0.12)'; bx.fillRect(0, 0, W, H); return; }
  if (f === 'amanhecer') { bx.fillStyle = 'rgba(255,200,170,0.10)'; bx.fillRect(0, 0, W, H); for (let i = 0; i < 5; i++) { const x = ((t * 0.1 + i * 150) % (W + 200)) - 100; bx.fillStyle = 'rgba(240,236,250,0.12)'; bx.beginPath(); bx.ellipse(x, GY + 40 + i * 30, 80, 6, 0, 0, 7); bx.fill(); } return; }
  if (!escuro3()) return;
  if (!NOITE3.c || NOITE3.c.width !== W) NOITE3.c = mk(W, H);
  const c = NOITE3.c, x = c.getContext('2d');
  x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, W, H);
  x.fillStyle = f === 'madrugada' ? 'rgba(6,8,26,0.8)' : 'rgba(8,10,34,0.74)'; x.fillRect(0, 0, W, H);
  x.globalCompositeOperation = 'destination-out';
  for (const [lx, ly, r] of luzes3()) { const fl = r * (1 + Math.sin(t / 7 + lx) * 0.04); const g = x.createRadialGradient(lx, ly, 0, lx, ly, fl); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.55, 'rgba(0,0,0,0.75)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.beginPath(); x.arc(lx, ly, fl, 0, 7); x.fill(); }
  x.globalCompositeOperation = 'source-over';
  bx.drawImage(c, 0, 0);
  // cor das luzes por cima (aditivo)
  for (const [lx, ly, r, cor] of luzes3()) if (r >= 24) luz3(lx, ly, r * 0.7, cor, 0.22);
  // vagalumes
  for (let i = 0; i < 16; i++) { const fx = (hash(i, 1, 6) % W + Math.sin(t / 50 + i) * 20 + W) % W, fy = GY + hash(i, 2, 6) % (ROWS * CEL) + Math.sin(t / 23 + i * 2) * 6; bx.globalAlpha = 0.4 + Math.sin(t / 9 + i) * 0.4; bx.fillStyle = '#ffe890'; bx.fillRect(Math.round(fx), Math.round(fy), 1, 1); } bx.globalAlpha = 1;
}
// inimigo fora da luz vira silhueta
{ const _du = desenhaUnidade3; desenhaUnidade3 = function (u, t) {
  if (escuro3() && u.lado === 'e' && u.hp > 0 && !u.lanterna && !iluminado3(u.x, u.y)) { bx.save(); bx.filter = 'brightness(0.18) saturate(0)'; _du.apply(this, arguments); bx.restore(); bx.filter = 'none'; return; }
  return _du.apply(this, arguments);
}; }
// a moça explica a noite na primeira luta noturna
{ const _m = menuVez3; menuVez3 = async function (u) { if (AR && AR.tutNoite) { AR.tutNoite = false; await say('[Luta de NOITE. Só se vê o que a luz alcança: a Lume' + (AR.u.some(q => q.lustre) ? ' virou LUSTRE (mais magia e fogo, menos vida, luz grande)' : '') + ', o fogo, os portais e as lanternas dos caçadores. Fora da luz o inimigo vira sombra e os golpes de longe perdem 1 de alcance.]', 'sis'); } return _m.apply(this, arguments); }; }
