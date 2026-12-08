// ================= DETALHES (pedidos do usuário, 07/12/2026) =================
// 1) O ADEREÇO DE CABEÇA DA LUME vem da forma que o jogador escolheu na T2 (her2.evoLume): ALVORADA = tiara de prata de
//    amanhecer (raios, pérola, gotas de cristal); LAREIRA = pente de latão com lanterninha de brasa e laço laranja. Aparece
//    na forma de gente dela em todo lugar: cenas, mapa da vila, arena, magia e no retrato das falas. (O Lustre da noite já
//    era o lustre evoluído.) Sem evolução na T2: nada muda.
// 2) O BAÚ PARADO fica com a TAMPA ABERTA e os OLHOS à mostra (como na T2): de frente = tampa aberta, olhos vermelhos,
//    respirando, piscando de vez em quando; de lado = tampa entreaberta; de costas = tampa (não dá para ver os olhos).

function aderecoLumeArt(ev) { return memo3('al2' + ev, () => {
  const P = new Pix(22, 14);
  if (ev === 'lareira') {
    const Lt = ramp('#c89a30');
    P.rect(3, 8, 11, 2, Lt[3]); P.rect(3, 9, 11, 1, Lt[1]); for (let x = 4; x < 14; x += 2) P.p(x, 10, Lt[2]);
    P.ball(16, 6, 3, 3, ['#7a2a0a', '#c8501a', '#ff8a30', '#ffc870', '#fff0c0']); P.rect(15, 2, 3, 1, Lt[2]); P.p(16, 1, Lt[3]); P.p(16, 5, '#fff0c0');
    P.poly([[2, 4], [6, 7], [2, 9]], '#f08a3a'); P.poly([[11, 4], [7, 7], [11, 9]], '#f08a3a'); P.rect(6, 6, 2, 2, '#d84a2a'); P.p(3, 5, '#ffc890'); P.p(10, 5, '#ffc890');
    P.line(6, 8, 4, 12, '#d84a2a'); P.line(7, 8, 9, 13, '#d84a2a');
  } else {
    const Ag = ramp('#a8b0c8');
    for (let x = 2; x <= 19; x++) { const y = 10 - Math.round(Math.sin((x - 2) / 17 * Math.PI) * 3); P.p(x, y, Ag[3]); P.p(x, y + 1, Ag[1]); }
    for (let a = 0; a < 7; a++) { const an = Math.PI + a / 6 * Math.PI, r = a % 2 ? 7 : 5; P.line(11, 6, Math.round(11 + Math.cos(an) * r), Math.round(6 + Math.sin(an) * r * 0.8), a % 2 ? '#fff0b0' : '#ffd0e0'); }
    P.ball(11, 6, 2, 2, ['#f0b8d0', '#ffd0e0', '#fff0f4', '#ffffff', '#ffffff']); P.p(10, 5, '#ffffff');
    for (const x of [5, 17]) { P.p(x, 9, '#bff0ff'); P.p(x, 10, '#8ac8f0'); P.p(x, 11, '#bff0ff'); }
  }
  return P.outline().canvas(); }); }
// onde fica a cabeça em cada desenho da Lume (centro x relativo à largura, topo do cabelo)
const LUME_CAB6 = { l_frente: [0.5, 4], l_lado: [0.52, 4], l_lado2: [0.5, 4], l_costas: [0.5, 4], l_andar_lado: [0.56, 3], l_magia: [0.42, 4] };
const ADORNO6 = new WeakMap();
let LUME_KEY6 = null;
function chaveLume6(c) {
  if (!LUME_KEY6) { LUME_KEY6 = new Map(); if (typeof IA3 !== 'undefined') for (const k of Object.keys(LUME_CAB6)) for (const fr of (IA3[k] || [])) LUME_KEY6.set(fr, k); }
  return LUME_KEY6.get(c);
}
function adornaLume6(c) {
  const ev = evoLume3(); if (!ev || !c) return c;
  const k = chaveLume6(c); if (!k) return c;
  let g = ADORNO6.get(c); if (g) return g;
  const [fx, top] = LUME_CAB6[k], A = aderecoLumeArt(ev);
  g = mk(c.width, c.height); const x = g.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(c, 0, 0);
  x.drawImage(A, Math.round(c.width * fx - A.width / 2), top - 2);
  g._esq = c._esq; ADORNO6.set(c, g); return g;
}
{ const _sl6 = sprLume3; sprLume3 = function () { return adornaLume6(_sl6.apply(this, arguments)); }; }
{ const _al6 = atorLume3; atorLume3 = function () { const a = _al6.apply(this, arguments); if (a && a.img) { const f = a.img; a.img = t => adornaLume6(f(t)); } return a; }; }
// retrato da fala (l_rosto): o adereço em escala maior no alto da cabeça
if (WHO.lume) { const _pt6 = WHO.lume.portrait; WHO.lume.portrait = function () { const c = _pt6.apply(this, arguments), ev = evoLume3(); if (!ev || !c || typeof IA3 === 'undefined' || !(IA3.l_rosto || []).includes(c)) return c;
  let g = ADORNO6.get(c); if (g) return g; const A = aderecoLumeArt(ev); g = mk(c.width, c.height); const x = g.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(c, 0, 0); x.drawImage(A, Math.round(c.width / 2 - A.width * 0.75), 0, Math.round(A.width * 1.5), Math.round(A.height * 1.5)); ADORNO6.set(c, g); return g; }; }

// ---------- o baú parado: tampa aberta, olhos à mostra, respira e pisca ----------
const respira6 = new WeakMap();
function respira6f(c, t) {   // 1 px de respiração (achata e estica um pouquinho)
  if (!c) return c; const f = Math.floor(t / 30) % 2; if (!f) return c;
  let g = respira6.get(c); if (g) return g; g = mk(c.width, c.height); const x = g.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(c, 0, 0, c.width, c.height - 1, 0, 1, c.width, c.height - 1); g._esq = c._esq; respira6.set(c, g); return g;
}
function bauParado6(d, t) {
  const pisca = (t % 190) < 7;
  if (d === 'costas') return null;
  if (d === 'lado') { const c = iaq('b_lado_abre', pisca ? 1 : 2); if (c) { const L = iaq('b_lado', 0); if (L && L._esq !== undefined) c._esq = L._esq; } return respira6f(c, t); }
  return respira6f(pisca ? iaq('b_frente_abre', 1) : iaq('b_expr', 1), t);
}
{ const _sb6 = sprBau3; sprBau3 = function (t, st, u) {
  if (IA3ok && bauIA3() && u && !u.andando && (!st || st === '') && !u.humano) { const d = dirNome3(u), c = bauParado6(d, t); if (c) return c; }
  return _sb6.apply(this, arguments);
}; }
{ const _ae6 = atorEu; atorEu = function () { const a = _ae6.apply(this, arguments); if (a && a.img) { const f = a.img; a.img = t => (IA3ok && !G.humano3 && bauIA3()) ? (bauParado6('frente', t) || f(t)) : f(t); } return a; }; }

// ---------- NA VILA: quem você chama PARA, VIRA PARA VOCÊ e só volta a andar depois da conversa ----------
// (pedido do usuário: "quando você conversa com alguém, a pessoa continua andando; deveria se virar para você e só depois andar")
function viraPara6(n) { const dx = VM.px - n.x, dy = VM.py - n.y; n.dir = Math.abs(dx) > Math.abs(dy) ? [Math.sign(dx) || 1, 0] : [0, Math.sign(dy) || 1]; }
{ const _vf6 = vmFalar; vmFalar = async function (n) {
  if (!n) return _vf6.apply(this, arguments);
  n.conversa6 = true; n.anda = false; viraPara6(n); VM.dir = Math.abs(n.x - VM.px) > Math.abs(n.y - VM.py) ? [Math.sign(n.x - VM.px) || 1, 0] : [0, Math.sign(n.y - VM.py) || 1];
  try { return await _vf6.apply(this, arguments); } finally { n.conversa6 = false; n.pausa6 = 45; viraPara6(n); }
}; }
{ const _va6 = vmAtualizaNPC; vmAtualizaNPC = function (n) {
  if (n.conversa6) { n.anda = false; viraPara6(n); return; }               // parado, olhando para você
  if (n.pausa6 > 0) { n.pausa6--; n.anda = false; return; }               // um respiro antes de voltar ao caminho
  return _va6.apply(this, arguments);
}; }
