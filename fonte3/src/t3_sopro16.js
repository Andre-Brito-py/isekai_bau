// ================= T3: SOPRO DO DRAGÃO COM ANIMAÇÃO + FORMAÇÃO DAS CRIATURAS EM QUALQUER LUGAR (v16) =================
// Pedidos do usuário: "1) não vejo a opção de editar a formação das criaturas (quem fica no viveiro e quem levo para a
// luta)" — ela só aparecia indo até o cercado do Viveiro na vila; agora o menu Criaturas tem as duas abas (Baú / Viveiro,
// troca com as setas) em qualquer lugar fora da luta. "2) os ataques do dragão (batizei de Gaia) não têm nenhuma animação,
// principalmente o sopro de fogo" — agora cada técnica do filhote tem a sua: SOPRO DE BRASA (jato de fogo em cone que sai
// da boca, chamas que crescem, estouro no alvo e nos colados), CLARÃO (anel de luz que se abre), SOPRO DE GEADA (jato azul
// com cristais e gelo no alvo), FAÍSCA SALTITANTE (raio em zigue-zague pulando de alvo em alvo), ÂMBAR MORNO (abraço de luz
// cor de âmbar, faíscas subindo), RUGIDINHO (ondas de som).

// ---------- 1) formação das criaturas ----------
telaVivo3 = () => telaCriaturas7(!AR && temViveiro7());
if (typeof SEDE_SUB3 !== 'undefined' && SEDE_SUB3 && SEDE_SUB3.vivo) { SEDE_SUB3.vivo.run = () => telaCriaturas7(!AR && temViveiro7()); SEDE_SUB3.vivo.label = 'Criaturas: baú e viveiro'; }
{ const G0 = SEDE_EXTRA3.find(q => q.k === 'grupoC'); if (G0 && G0.run) { const _r = G0.run; G0.run = async function () { const _tc = telaCriaturas7; telaCriaturas7 = (v) => _tc(!AR && temViveiro7() ? true : v); try { return await _r.apply(this, arguments); } finally { telaCriaturas7 = _tc; } }; } }

// ---------- 2) as animações do dragão ----------
const FX16 = [];
function boca16(u, o) { const dx = Math.sign((o ? o.x : u.x + 1) - u.x) || (u.dir && u.dir[0]) || 1; return { x: cxu(u) + dx * 8, y: cyu(u) - 12, dx }; }
function part16(x, y, vx, vy, life, c, s, extra) { FX16.push(Object.assign({ x, y, vx, vy, life, max: life, c, s }, extra || {})); }
async function soproAnim16(u, o, tipo) {   // jato em cone da boca até o alvo
  const B = boca16(u, o), tx = cxu(o), ty = cyu(o) - 10, n = 34, quente = tipo === 'brasa';
  const cores = quente ? ['#fff4c0', '#ffd860', '#ff9a30', '#ff5a20', '#c82a10'] : ['#ffffff', '#e0f8ff', '#a8e0ff', '#6ab8f0', '#4a88c8'];
  sfx(quente ? 'crit' : 'blip', quente ? undefined : 1500);
  for (let f = 0; f < 34; f++) {
    for (let k = 0; k < 7; k++) { const sp = 2.4 + Math.random() * 1.8, ang = Math.atan2(ty - B.y, tx - B.x) + (Math.random() - 0.5) * 0.55, vida = Math.round(Math.hypot(tx - B.x, ty - B.y) / sp) + 4;
      part16(B.x, B.y + (Math.random() - 0.5) * 3, Math.cos(ang) * sp, Math.sin(ang) * sp, vida, cores[Math.floor(Math.random() * 3)], 3, { cresce: quente ? 0.2 : 0.08, esfria: cores, sobe: quente ? -0.03 : 0.02, cristal: !quente && Math.random() < 0.25 }); }
    if (f % 3 === 0) { luz3(B.x, B.y, 26, quente ? '#ff9a30' : '#a8e0ff', 0.35); luz3((B.x + tx) / 2, (B.y + ty) / 2, 30, quente ? '#ff7a20' : '#a8e0ff', 0.25); }
    if (f % 8 === 0) shake(1);
    await wait(1);
  }
  // estouro no alvo
  for (let k = 0; k < (quente ? 44 : 30); k++) { const a = Math.random() * 6.283, sp = 0.8 + Math.random() * 2.4; part16(tx, ty, Math.cos(a) * sp, Math.sin(a) * sp - (quente ? 0.6 : 0), 18 + Math.random() * 14, cores[Math.floor(Math.random() * cores.length)], quente ? 4 : 3, { cresce: quente ? 0.1 : 0, sobe: quente ? -0.05 : 0.03, cristal: !quente }); }
  FX16.push({ flash: true, x: tx, y: ty, life: 12, max: 12, c: quente ? '#ff9a30' : '#c8f0ff', r: 34 });
  if (!quente) FX16.push({ gelo: true, u: o, life: 50, max: 50 });
  shake(quente ? 4 : 2); await wait(6);
}
async function clarao16(u) { const x = cxu(u), y = cyu(u) - 10; sfx('rune'); FX16.push({ anel: true, x, y, life: 26, max: 26, c: '#fff4c0', r: 2.5 * 24 }); FX16.push({ flash: true, x, y, life: 14, max: 14, c: '#ffffff', r: 40 });
  for (let k = 0; k < 24; k++) { const a = k / 24 * 6.283; part16(x, y, Math.cos(a) * 2.2, Math.sin(a) * 1.3, 22, k % 2 ? '#fff4c0' : '#ffe080', 2); } await wait(14); }
async function raio16(u, alvos) { let a = { x: boca16(u, alvos[0]).x, y: cyu(u) - 12 }; sfx('crit');
  for (const o of alvos) { const b = { x: cxu(o), y: cyu(o) - 10 }; FX16.push({ raio: true, a: Object.assign({}, a), b, life: 14, max: 14 }); FX16.push({ flash: true, x: b.x, y: b.y, life: 10, max: 10, c: '#fff070', r: 16 });
    for (let k = 0; k < 8; k++) { const an = Math.random() * 6.283; part16(b.x, b.y, Math.cos(an) * 1.6, Math.sin(an) * 1.6, 12, '#fff070', 1); } a = b; await wait(7); } }
async function abraco16(u, o) { const x = cxu(o), y = cyu(o) - 10; FX16.push({ anel: true, x, y, life: 30, max: 30, c: '#ffc860', r: 18, fecha: true });
  for (let k = 0; k < 18; k++) part16(x + (Math.random() - 0.5) * 16, y + 8, (Math.random() - 0.5) * 0.3, -0.5 - Math.random() * 0.6, 34, k % 3 ? '#ffd890' : '#ff9ab0', k % 5 ? 1 : 2, { coracao: k % 5 === 0 }); await wait(16); }
async function rugido16(u) { const B = boca16(u, null); for (let i = 0; i < 3; i++) { FX16.push({ anel: true, x: B.x, y: B.y, life: 22, max: 22, c: '#ffe8b0', r: 22 + i * 6, arco: B.dx }); await wait(5); } }
// cada técnica ganha a sua animação antes do efeito
const ANIM16 = {
  soproBrasa: (u, o) => soproAnim16(u, o, 'brasa'), soproGeada: (u, o) => soproAnim16(u, o, 'geada'), clarao: u => clarao16(u),
  faiscaSalta: (u, o) => { const L = [o]; const ja = new Set([o]); let at = o; for (let i = 0; i < 2; i++) { const p = AR.u.filter(q => q.lado === 'e' && q.hp > 0 && !ja.has(q) && ad(q, at) <= 2).sort((a, b) => ad(a, at) - ad(b, at))[0]; if (!p) break; L.push(p); ja.add(p); at = p; } return raio16(u, L); },
  ambarMorno: (u, o) => abraco16(u, o), rugidinho: u => rugido16(u)
};
for (const [k, fn] of Object.entries(ANIM16)) if (TEC3[k]) { const T = TEC3[k], _run = T.run; T.run = async function (u, o) { try { await fn(u, o); } catch (e) { } return _run.apply(this, arguments); }; }
// ---------- desenho ----------
{ const _da = drawArena3; drawArena3 = function () { const r = _da.apply(this, arguments); if (!AR) { FX16.length = 0; return r; }
  bx.save();
  for (let i = FX16.length - 1; i >= 0; i--) { const p = FX16[i]; p.life--; if (p.life <= 0) { FX16.splice(i, 1); continue; } const k = p.life / p.max;
    if (p.flash) { luz3(p.x, p.y, p.r * (1.2 - k * 0.4), p.c, 0.5 * k); continue; }
    if (p.anel) { bx.globalAlpha = k; bx.strokeStyle = p.c; bx.lineWidth = 2; const rr = p.fecha ? p.r * k + 4 : p.r * (1 - k) + 3; bx.beginPath(); if (p.arco) bx.ellipse(p.x, p.y, rr, rr * 0.6, 0, p.arco > 0 ? -1.1 : 2.04, p.arco > 0 ? 1.1 : 4.24); else bx.ellipse(p.x, p.y, rr, rr * 0.6, 0, 0, 7); bx.stroke(); bx.lineWidth = 1; continue; }
    if (p.raio) { bx.globalAlpha = Math.min(1, k * 1.5); bx.strokeStyle = k > 0.5 ? '#ffffff' : '#fff070'; bx.lineWidth = 2; bx.beginPath(); bx.moveTo(p.a.x, p.a.y); const n = 6; for (let j = 1; j < n; j++) { const t = j / n; bx.lineTo(p.a.x + (p.b.x - p.a.x) * t + (Math.random() - 0.5) * 8, p.a.y + (p.b.y - p.a.y) * t + (Math.random() - 0.5) * 8); } bx.lineTo(p.b.x, p.b.y); bx.stroke(); bx.lineWidth = 1; continue; }
    if (p.gelo) { if (!p.u || p.u.hp <= 0) continue; bx.globalAlpha = Math.min(1, k * 2) * 0.8; const x = cxu(p.u), y = cyu(p.u); bx.fillStyle = '#c8f0ff'; for (let j = 0; j < 5; j++) { const gx = x - 10 + j * 5, h = 4 + ((j * 7) % 5); bx.beginPath(); bx.moveTo(gx, y); bx.lineTo(gx + 2, y - h); bx.lineTo(gx + 4, y); bx.fill(); } continue; }
    p.x += p.vx; p.y += p.vy; p.vy += p.sobe || 0; p.s += p.cresce || 0;
    const ci = p.esfria ? Math.min(p.esfria.length - 1, Math.floor((1 - k) * p.esfria.length)) : -1; bx.globalAlpha = Math.min(1, k * 1.6); bx.fillStyle = ci >= 0 ? p.esfria[ci] : p.c;
    const s = Math.max(1, Math.round(p.s));
    if (p.cristal) { bx.fillRect(Math.round(p.x), Math.round(p.y - s), 1, s * 2 + 1); bx.fillRect(Math.round(p.x - s), Math.round(p.y), s * 2 + 1, 1); }
    else if (p.coracao) { const X = Math.round(p.x), Y = Math.round(p.y); bx.fillRect(X - 1, Y, 1, 1); bx.fillRect(X + 1, Y, 1, 1); bx.fillRect(X - 1, Y + 1, 3, 1); bx.fillRect(X, Y + 2, 1, 1); }
    else bx.fillRect(Math.round(p.x - s / 2), Math.round(p.y - s / 2), s, s);
  }
  bx.restore(); return r; }; }
