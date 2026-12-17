// ================= TEMPORADA 3: BASE (estado, herança, laço, título) =================
// Bíblia: head3.html (T3) + a bíblia completa da T1/T2 (fonte2/src/head.html). Consultar SEMPRE antes de escrever.
'use strict';
const SAVE3 = 'renasci_t3_v1';
// ---------- herança ----------
// Padrão (sem save da T2 neste aparelho): o caminho do André (T1: caixote>ferro>espinho>carniceiro>arca), Lume e Rita,
// a moça "Lira", o beijo e a noite a mais. O jogador pode colar o código RCB-H2 (T2) ou RCB-H1 (T1, pulou a T2).
const HER2_PADRAO = { v: 2, padrao: true, name: 'André', species: 'arca', evo3: 'escriba', evo7: 'palimpsesto', evoLume: null, nomeMoca: 'Lira', poder: 9, lv: 38,
  escolhas: { apagar: 'noite', beijo: true, cancao: true, lumeHeart: 6, ritaViuRosto: true, vila: true },
  magia: { elems: ['brasa', 'geada', 'seiva', 'faisca', 'vao'], forms: ['dardo', 'onda', 'veu'], mods: [], fus: [] }, pilares: [], cobres: 400,
  flags: { c10Fim: true, coretoVeio: true }, t1: { name: 'André', esc: { marlene: 'conosco' } },
  grupo: [{ id: 'bau', lv: 38, mhp: 720, mmp: 110, atk: 52, mag: 66, def: 40, mdef: 38, spd: 12 }, { id: 'lume', lv: 37, mhp: 520, mmp: 140, atk: 30, mag: 70, def: 28, mdef: 44, spd: 15 }, { id: 'rita', lv: 37, mhp: 780, mmp: 40, atk: 70, mag: 20, def: 50, mdef: 30, spd: 13 }] };
function b64json3(b) { return JSON.parse(decodeURIComponent(escape(atob(b)))); }
// v1.0 (pedido do usuário): toda T2 TERMINADA no mesmo app aparece aqui para escolher (uma por slot da T2).
function lerHer2Todas() {
  const L = [];
  try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (/^renasci_heranca2_s\d+$/.test(k)) { const h = JSON.parse(localStorage.getItem(k)); if (h) L.push(h); } } } catch (e) { }
  L.sort((a, b) => ((b._meta || {}).quando || 0) - ((a._meta || {}).quando || 0));
  if (!L.length) { const h = lerHer2Local(); if (h) L.push(h); }
  return L;
}
const NOME_FORMA3 = { guardiao: 'Farol-Guardião', tempestade: 'Farol-Tempestade', labirinto: 'Vão-Labirinto', boca: 'Vão-Boca', bibliotecario: 'Escriba-Bibliotecário', palimpsesto: 'Escriba-Palimpsesto' };
async function escolherHer3() {   // null = sem herança (padrão); false = cancelou
  const L = lerHer2Todas(); if (L.length <= 1) return L[0] || null;
  const hrs = t => Math.floor((t || 0) / 3600) + 'h' + String(Math.floor(((t || 0) % 3600) / 60)).padStart(2, '0');
  const ops = L.map(h => { const m = h._meta || {}; return { label: (m.slot ? 'Slot ' + m.slot + ' · ' : '') + (h.name || 'Sem nome'), right: hrs(m.tempo || h.tempo), d: 'Forma: ' + (NOME_FORMA3[h.evo7] || h.evo7 || h.evo3 || '?') + (h.evoLume ? ' · Lume-' + (h.evoLume === 'alvorada' ? 'Alvorada' : 'Lareira') : '') + (h.lv ? ' · Nv ' + h.lv : '') + '. Terminou a T2 neste aparelho.' }; });
  ops.push({ label: 'Sem herança', d: 'Começa com o grupo padrão.' });
  const i = await list({ x: 44, y: 80, w: 152, title: 'Qual T2 continuar?', items: ops, desc: n => ops[n] && ops[n].d, descY: 196 });
  if (i < 0) return false; return i === L.length ? null : L[i];
}
function lerHer2Local() { try { const s = localStorage.getItem('renasci_heranca2'); if (s) return JSON.parse(s); } catch (e) { } return null; }
function her2DeCodigo(code) {
  code = (code || '').trim().replace(/\s+/g, '');
  try {
    if (code.startsWith('RCB-H2.')) { const H = b64json3(code.slice(7)); return H && H.name ? H : null; }
    if (code.startsWith('RCB-H1.')) { const T1 = b64json3(code.slice(7)); if (!T1 || !T1.name) return null; return Object.assign(JSON.parse(JSON.stringify(HER2_PADRAO)), { padrao: false, pulouT2: true, name: T1.name, t1: T1, species: T1.grau5 || 'arca', lv: 30, grupo: null }); }
  } catch (e) { }
  return null;
}
// ---------- atributos da T3 (bíblia: ATRIBUTOS DA T3) ----------
// ataque físico, ataque mágico, defesa física, defesa mágica, TENACIDADE (resiste a controle), VELOCIDADE (ordem na linha
// do tempo), DESTREZA (precisão, crítico, bônus pelas costas, escapar do travamento), DOMÍNIO (invocações e captura).
const PAPEL3 = {
  bau: { nome: () => G.name, ten: 14, des: 6, dom: 14, ps: 3, papel: 'Tanque e cobertura viva; captura e solta criaturas.' },
  lume: { nome: () => 'Lume', ten: 6, des: 10, dom: 4, ps: 4, papel: 'Apoio de longe: cura, luz, cantigas.' },
  rita: { nome: () => 'Rita', ten: 12, des: 12, dom: 2, ps: 4, papel: 'Segura a linha; empurra com a lança.' },
  tiago: { nome: () => 'Tiago', ten: 12, des: 9, dom: 2, ps: 4, papel: 'Herói nº 30: protege a casa vizinha e quebra escudo.' }
};
function membroT3(g) {
  const P = PAPEL3[g.id] || PAPEL3.rita, lv = g.lv || 30;
  return { id: g.id, nome: P.nome(), lv, mhp: g.mhp || 400 + lv * 10, mmp: g.mmp || 60 + lv, atkF: g.atk || 40, atkM: g.mag || 40, defF: g.def || 35, defM: g.mdef || g.def || 35,
    vel: g.spd || 12, ten: P.ten + Math.floor(lv / 6), des: P.des + Math.floor(lv / 5), dom: P.dom + Math.floor(lv / 8), ps: P.ps, papel: P.papel };
}
function aplicarHer2(H) {
  G.her2 = H; G.name = H.name || 'André'; G.species = (IMG.chest[H.species] ? H.species : 'arca'); G.nomeMoca = H.nomeMoca || 'Lira';
  G.cobres = H.cobres || 0; G.flags = G.flags || {};
  const base = (H.grupo && H.grupo.length) ? H.grupo : HER2_PADRAO.grupo.map(g => Object.assign({}, g, { lv: H.lv || g.lv }));
  G.grupo3 = base.filter(g => PAPEL3[g.id]).map(membroT3);
  if (!G.grupo3.find(m => m.id === 'bau')) G.grupo3.unshift(membroT3(HER2_PADRAO.grupo[0]));
  G.criaturas = G.criaturas || [];
  G.magia3 = { elems: ((H.magia && H.magia.elems) || []).filter(e => ELEM3[e]) };
  for (const e of ['brasa', 'geada', 'seiva', 'faisca']) if (!G.magia3.elems.includes(e)) G.magia3.elems.push(e);
}
function salvar3() { try { localStorage.setItem(SAVE3, JSON.stringify({ name: G.name, species: G.species, nomeMoca: G.nomeMoca, her2: G.her2, flags: G.flags, grupo3: G.grupo3, eq3: G.eq3, criaturas: G.criaturas, magia3: G.magia3, cobres: G.cobres, time: G.time, cap: G.cap3 || 1 })); } catch (e) { } }
function carregar3() { try { const s = localStorage.getItem(SAVE3); if (!s) return false; Object.assign(G, JSON.parse(s)); return true; } catch (e) { return false; } }
const temSave3 = () => { try { return !!localStorage.getItem(SAVE3); } catch (e) { return false; } };

// ---------- falas novas ----------
Object.assign(WHO, {
  // a moça de âmbar FUNDIDA ao Catálogo no fim da T2 (os colchetes viraram âmbar): a voz do "sistema" agora é ela
  sis: { name: () => G.nomeMoca || 'Lira', portrait: () => PT('moca'), voice: () => sfx('blipTri', 1320), col: '#ffd890', edge: '#e0a040' },
  tiago: { name: () => 'Tiago', portrait: () => PT('tiago'), voice: () => sfx('blip', 520), col: '#d8e8ff' },
  otavio: { name: () => 'Otávio', portrait: () => retratoOtavio(), voice: () => sfx('blip', 760), col: '#c8d8ff', edge: '#6a8ae8' },
  cacador: { name: () => 'Caçador', portrait: () => retratoCacador(), voice: () => sfx('blipLow', 140), col: '#e8c8a8', edge: '#a8603a' },
  sistema: { voice: () => sfx('blipTri', 1320), col: '#ffd890', edge: '#e0a040' }
});

// ---------- cena (quadro desenhado + atores) ----------
const CENA3 = { bg: null, atores: [], fx: [], t: 0 };
function cena3(bg, atores = []) { CENA3.bg = bg; CENA3.atores = atores; CENA3.t = 0; V.scene = 'cena'; }
function drawCena3() {
  CENA3.t++;
  if (CENA3.bg) CENA3.bg(CENA3.t); else { bx.fillStyle = '#000'; bx.fillRect(0, 0, W, H); }
  const L = CENA3.atores.slice().sort((a, b) => a.y - b.y), OX = OXW();
  for (const a of L) { const c = typeof a.img === 'function' ? a.img(CENA3.t) : a.img; if (!c) continue; const x = W / 2 + (a.x - 120) * (W > 300 ? 1.45 : 1), ay = a.y - 24, resp = (a.eu || a.resp) && Math.sin(CENA3.t / 26 + a.x) > 0.7 ? 1 : 0; sombra3(x, ay, c.width * 0.35); bx.drawImage(c, Math.round(x - c.width / 2), Math.round(ay - c.height + resp), c.width, c.height - resp); if (a.aura && typeof bauIA3 === 'function' && bauIA3() && !G.humano3 && !UI.stack.some(w => w.type === 'dado')) letrasPalimpsesto3(x, ay - c.height * 0.55, CENA3.t, 16); }
  if (CENA3.flash) { const f = CENA3.flash; f.t++; const k = f.t / 24; const fx3 = W / 2 + (f.x - 120) * (W > 300 ? 1.45 : 1), fy3 = f.y - 24; luz3(fx3, fy3 - 20, 40 * (1 - k) + 10, '#ffd870', 0.8 * (1 - k)); bx.globalAlpha = Math.max(0, 0.6 * (1 - k)); bx.fillStyle = '#fff4d8'; bx.fillRect(Math.round(fx3 - 6 + k * 4), 0, Math.round(12 - k * 8), fy3); bx.globalAlpha = 1; if (f.t > 24) CENA3.flash = null; }
  particulas3();
}
// ---------- cartões ----------
let CARD3 = null;
function cartao3(linhas, o = {}) { return new Promise(r => { CARD3 = { linhas, t: 0, r, n: o.n || 200, bg: o.bg || null }; V.scene = 'card3'; }); }
function drawCard3() {
  const C = CARD3; if (!C) return; C.t++;
  if (C.bg) C.bg(C.t); else { bx.fillStyle = '#05040a'; bx.fillRect(0, 0, W, H); }
  const a = Math.min(1, C.t / 30, (C.n - C.t) / 30);
  if (C.bg) { const y0 = 168 - (C.linhas.length - 1) * 5 - 12, hh = C.linhas.length * 13 + 14; bx.globalAlpha = 0.55 * a; bx.fillStyle = '#05040a'; bx.fillRect(0, y0, W, hh); bx.globalAlpha = 1; }
  C.linhas.forEach((l, i) => { const big = i === 0 && !C.bg; txt(l, W / 2, (C.bg ? 168 : 96) + i * (big ? 18 : 13) - (C.linhas.length - 1) * 5, { align: 'center', col: i === 0 ? '#ffd890' : '#e8e0f0', alpha: a, sz: big ? 1.15 : 1, shadow: true, w: 220 }); });
  if (C.t >= C.n || (C.t > 40 && (btnp('a') || btnp('b')))) { const r = C.r; CARD3 = null; V.scene = 'cena'; r(); }
}

// ---------- partículas e luz (bíblia: checklist gráfico 1-3) ----------
const PART3 = [];
function poeira3(x, y, n, col, o = {}) { for (let i = 0; i < n; i++) PART3.push({ x, y, vx: rand(-1, 1) * (o.v || 1), vy: rand(-1.5, 0.2) * (o.v || 1), g: o.g ?? 0.06, life: o.life || rand(20, 40), c: col, s: o.s || 1 }); }
function particulas3() {
  for (let i = PART3.length - 1; i >= 0; i--) { const p = PART3[i]; p.x += p.vx; p.y += p.vy; p.vy += p.g; if (--p.life <= 0) { PART3.splice(i, 1); continue; } bx.globalAlpha = Math.min(1, p.life / 15); bx.fillStyle = p.c; bx.fillRect(Math.round(p.x), Math.round(p.y), p.s, p.s); }
  bx.globalAlpha = 1;
}
function sombra3(x, y, rw) { bx.fillStyle = 'rgba(0,0,0,0.32)'; bx.beginPath(); bx.ellipse(Math.round(x), Math.round(y) - 1, Math.max(4, rw), Math.max(2, rw * 0.35), 0, 0, Math.PI * 2); bx.fill(); }
function luz3(x, y, r, col, a = 0.5) { const g = bx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); bx.globalAlpha = a; bx.globalCompositeOperation = 'lighter'; bx.fillStyle = g; bx.fillRect(x - r, y - r, r * 2, r * 2); bx.globalCompositeOperation = 'source-over'; bx.globalAlpha = 1; }
const VIN3 = {}; function vinheta3(a = 0.55) { const k = W + 'x' + H + ':' + a; let c = VIN3[k]; if (!c) { c = VIN3[k] = mk(W, H); const x = c.getContext('2d'), cx = W / 2, g = x.createRadialGradient(cx, 120, 70, cx, 120, Math.max(175, W * 0.62)); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(6,4,14,${a})`); x.fillStyle = g; x.fillRect(0, 0, W, H); } bx.drawImage(c, 0, 0); }   // em cache (fps)

// ---------- laço ----------
// TELA CHEIA (pedido do usuário): as cenas e a arena usam a largura toda (W cresce no celular deitado, até 520);
// as janelas de texto (feitas para 240) ficam centralizadas por cima.
const OXW = () => Math.floor((W - 240) / 2);
function tick() {
  FRAME++;
  JP = { ...JPQ }; for (const k in JPQ) delete JPQ[k];
  for (let i = WAITS.length - 1; i >= 0; i--) if (--WAITS[i].n <= 0) { const w = WAITS.splice(i, 1)[0]; w.r(); }
  if (V.tw) { const t = V.tw; t.t++; V.fade = t.from + (t.to - t.from) * Math.min(1, t.t / t.n); if (t.t >= t.n) { V.tw = null; t.r(); } }
  if (V.fade > 0.9 && !V.tw && V.scene === 'cena' && !UI.top()) { if (++V.preto34 > 240) { V.preto34 = 0; V.tw = { from: V.fade, to: 0, n: 16, t: 0, r: () => { } }; } } else V.preto34 = 0;   // v34: nada fica preto parado por mais de 4 s
  if (V.scene === 'arena' || V.scene === 'cena') G.time = (G.time || 0) + 1 / 60;
  const top = UI.top();
  if (top) { top.update(); if (V.scene === 'arena') updateArena3(); } else if (V.scene === 'arena') updateArena3(); else if (V.scene === 'title') updateTitle3();   // v19: com menu aberto a luta continua animando
  if (V.scene === 'arena') drawArena3();
  else if (V.scene === 'cena') drawCena3();
  else if (V.scene === 'card3') drawCard3();
  else if (V.scene === 'title') drawTitle3();
  else { bx.fillStyle = '#000'; bx.fillRect(0, 0, W, H); }
  const OX = OXW(); bx.save(); bx.translate(OX, 0); TXO.x = OX;
  for (const w of UI.stack) w.draw();
  bx.restore(); TXO.x = 0;
  if (V.fade > 0) { bx.fillStyle = `rgba(0,0,0,${V.fade})`; bx.fillRect(0, 0, W, H); }
  let sx = 0, sy = 0; if (V.shake > 0) { V.shake--; sx = Math.round(rand(-2, 2)); sy = Math.round(rand(-2, 2)); }
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, cvs.width, cvs.height);
  ctx.drawImage(buf, 0, 0, W, H, Math.round(sx * S), Math.round(sy * S), cvs.width, cvs.height);
  if (sx || sy) for (const t of TQ) { t.x += sx; t.y += sy; }
  flushText();
}
let FT3 = 0, AC3 = 0, TKC3 = 0;
// v34: se o jogo quebrar desenhando (erro em todo quadro), em vez de congelar em silêncio ele mostra o erro na tela
// (dá para mandar um print) e tenta voltar para a vila.
const ERR34 = { n: 0, msg: '', mostrado: 0 };
function erroNaTela34() {
  try { ctx.fillStyle = '#100818'; ctx.fillRect(0, 0, cvs.width, cvs.height); ctx.fillStyle = '#ffd8a0'; const fs = Math.max(12, Math.round(cvs.height / 28)); ctx.font = fs + 'px monospace';
    const L = ['Algo quebrou no desenho do jogo.', 'Mande um print desta tela para o Claude.', 'Depois, feche e abra o jogo de novo.', ''];
    const m = ERR34.msg, per = Math.max(20, Math.floor(cvs.width / (fs * 0.62)) - 2); for (let i = 0; i < m.length && L.length < 14; i += per) L.push(m.slice(i, i + per));
    L.forEach((l, i) => ctx.fillText(l, fs, fs * 2 + i * fs * 1.4)); } catch (e) { }
  ERR34.mostrado++;
}
function frame(ts) {
  if (!FT3) FT3 = ts; AC3 += Math.min(100, ts - FT3); FT3 = ts;
  // v19 (travamentos): se o aparelho está lento (tick caro), faz NO MÁXIMO uma atualização por quadro e joga fora o atraso,
  // em vez de empilhar 4 por quadro (isso virava uma espiral: quadro mais pesado, mais atraso, mais travado)
  let n = 0; const lim = TKC3 > 9 ? 1 : 2;
  while (AC3 >= 1000 / 60 - 1 && n < lim) { AC3 -= 1000 / 60; const a = performance.now(); try { tick(); ERR34.n = 0; } catch (e) { console.error('tick', e); ERR34.n++; ERR34.msg = String(e && (e.stack || e.message) || e).split('\n').slice(0, 3).join(' | '); if (ERR34.n > 20) erroNaTela34(); } TKC3 = TKC3 * 0.9 + (performance.now() - a) * 0.1; n++; }
  if (AC3 < 0 || n >= lim) AC3 = 0;
  requestAnimationFrame(frame);
}
function run3(f) { V.busy++; return Promise.resolve().then(f).catch(e => console.error(e)).finally(() => V.busy--); }

// ---------- título ----------
const TIT3 = { t: 0 };
function updateTitle3() { TIT3.t++; }
function drawTitle3() {
  const t = TIT3.t, cx = W / 2;
  bx.fillStyle = '#07060f'; bx.fillRect(0, 0, W, H);
  for (let i = 0; i < 70 + W / 4; i++) { const x = hash(i, 1, 7) % W, y = hash(i, 2, 7) % 170, tw = (Math.sin(t / 20 + i) + 1) / 2; bx.fillStyle = i % 7 ? `rgba(200,190,255,${0.25 + tw * 0.5})` : `rgba(255,216,140,${0.4 + tw * 0.5})`; bx.fillRect(x, y, 1, 1); }
  // estrela cadente de vez em quando
  const sc = t % 420; if (sc < 30) { bx.globalAlpha = 1 - sc / 30; bx.fillStyle = '#fff4d8'; for (let i = 0; i < 8; i++) bx.fillRect(Math.round(W * 0.8 - sc * 4 + i * 2), Math.round(20 + sc * 1.5 - i), 1, 1); bx.globalAlpha = 1; }
  // o vale e o primeiro barracão, contra o amanhecer (parallax leve)
  const g = bx.createLinearGradient(0, 120, 0, 240); g.addColorStop(0, '#2a1a3a'); g.addColorStop(1, '#0a0812'); bx.fillStyle = g; bx.fillRect(0, 150, W, 90);
  bx.fillStyle = '#100a18'; for (let x = 0; x < W; x++) { const h = 34 + Math.sin((x + t * 0.05) / 37) * 12 + Math.sin(x / 13) * 3; bx.fillRect(x, 158 - h, 1, h + 80); }
  bx.fillStyle = '#140e1e'; for (let x = 0; x < W; x++) { const h = 22 + Math.sin((x + t * 0.12) / 19) * 8 + Math.sin(x / 7) * 3; bx.fillRect(x, 168 - h, 1, h + 80); }
  const bxh = cx + 30; bx.fillStyle = '#1e1628'; bx.fillRect(bxh, 150, 40, 24); bx.fillStyle = '#2a1e30'; bx.beginPath(); bx.moveTo(bxh - 4, 152); bx.lineTo(bxh + 20, 138); bx.lineTo(bxh + 44, 152); bx.fill();
  bx.fillStyle = '#ffcf6a'; bx.fillRect(bxh + 10, 158, 4, 5); luz3(bxh + 12, 160, 22, '#ffb040', 0.5 + Math.sin(t / 9) * 0.1);
  for (let i = 0; i < 6; i++) { const fx = (hash(i, 5, 3) % W + t * 0.2 * (i % 2 ? 1 : -1) + W) % W, fy = 170 + Math.sin(t / 30 + i) * 10 + i * 6; bx.fillStyle = '#ffe890'; bx.globalAlpha = 0.5 + Math.sin(t / 10 + i) * 0.4; bx.fillRect(Math.round(fx), Math.round(fy), 1, 1); } bx.globalAlpha = 1;
  const ch = IMG.chest[G.species] || IMG.chest.arca; const c = sprBau3(t, '') || ch.three || ch.front; const bob = Math.round(Math.sin(t / 30) * 1);
  luz3(cx - 40, 172, 40, '#c890ff', 0.35); bx.drawImage(c, Math.round(cx - 40 - c.width / 2), 176 - c.height + bob); if (typeof bauIA3 === 'function' && bauIA3()) letrasPalimpsesto3(cx - 40, 176 - c.height / 2, t, 18);
  txt('RENASCI COMO BAÚ', cx, 38, { align: 'center', col: '#ffe8b0', sz: 1.5, shadow: true });
  txt('TEMPORADA 3', cx, 62, { align: 'center', col: '#c8a0ff', shadow: true });
  txt('O Baú do Vão', cx, 78, { align: 'center', col: '#ffd890', shadow: true });
  if (!UI.top() && Math.floor(t / 30) % 2) txt('aperte A', cx, 222, { align: 'center', col: '#8fe3d8' });
  vinheta3(0.5);
}
async function titleFlow3() {
  V.scene = 'title'; playMusic && TRACKS.titulo3 && playMusic('titulo3');
  while (!btnp('a')) await wait(1);
  for (;;) {
    const tem = temSave3(), local = lerHer2Local();
    const ops = [{ label: tem ? 'Continuar' : 'Começar', d: tem ? 'Volta de onde parou.' : 'Começa a última temporada.' }, { label: 'Começar de novo', d: 'Lê a herança e começa do início.' }, { label: 'Colar código de herança', d: 'RCB-H2 (fim da T2) ou RCB-H1 (fim da T1). No site, a herança da T2 já é lida sozinha.' }, { label: 'Arena de teste', d: 'Uma luta de treino na grade, com o grupo herdado.' }, { label: 'Grupo e equipamento', d: 'Monte as builds: arma, roupa, cabeça, amuleto e relíquia de cada um. Os itens da T2 e os novos da T3.' }, { label: 'Opções', d: 'Dados na luta: rolam sozinhos (rápido) ou você rola os ataques do grupo.' }];
    if (location.hostname === 'andre-brito-py.github.io' || location.hostname === 'localhost') ops.push({ label: 'Outras temporadas', d: 'A Temporada 1, a 2 ou a 4, no mesmo app.' });
    const i = await list({ x: 54, y: ops.length > 6 ? 86 : 96, w: 132, title: local ? (lerHer2Todas().length > 1 ? lerHer2Todas().length + ' T2 terminadas aqui' : 'Herança da T2 achada') : 'Sem herança da T2 aqui', items: ops, desc: n => ops[n] && ops[n].d, descY: 196 });
    if (i === 0 && tem) { carregar3(); return continuar3(); }
    if (i === 1 && tem) { const q = await choose('* Começar de novo apaga o seu progresso na T3. Tem certeza?', ['Não', 'Sim, começar de novo'], 'n'); if (q !== 1) continue; }
    if (i === 0 || i === 1) { const Hs = await escolherHer3(); if (Hs === false) continue; aplicarHer2(Hs || HER2_PADRAO); G.flags = Object.assign({}, G.flags, { t3: 1 }); G.cap3 = 1; await resumoHeranca3(); return capitulo1_3(); }
    if (i === 2) { const code = await textInput('Código de herança', '', 4000, 'Cole aqui o código RCB-H2 (fim da Temporada 2) ou RCB-H1 (fim da Temporada 1).'); const H = her2DeCodigo(code); if (!H) { await say('* Esse código não abriu. Confira se copiou inteiro, começando por RCB-H2 ou RCB-H1.'); continue; } try { localStorage.setItem('renasci_heranca2', JSON.stringify(H)); } catch (e) { } aplicarHer2(H); G.cap3 = 1; await resumoHeranca3(); return capitulo1_3(); }
    if (i === 3) { if (!G.grupo3) aplicarHer2(lerHer2Local() || HER2_PADRAO); await arenaTeste3(); continue; }
    if (i === 5) { G.op3 = G.op3 || {}; const q = await choose('* Dados na luta? (agora: ' + (G.op3.dadoLuta === 'manual' ? 'eu rolo' : 'automático') + ')', ['Automático (rápido)', 'Eu rolo os ataques do grupo'], 'n'); if (q >= 0) G.op3.dadoLuta = q ? 'manual' : 'auto'; try { localStorage.setItem('renasci_t3_op', JSON.stringify(G.op3)); } catch (e) { } continue; }
    if (i === 6) { const q = await choose('* Ir para qual temporada?', ['Temporada 1', 'Temporada 2', 'Temporada 4'], 'n'); if (q < 0) continue; await fadeOut(24); playMusic(null); location.href = ['../', '../t2/', '../t4/'][q]; return; }
    if (i === 4) { if (!G.grupo3) { if (tem) carregar3(); else aplicarHer2(lerHer2Local() || HER2_PADRAO); } await telaEquip3(); continue; }
  }
}
async function resumoHeranca3() {
  const H = G.her2, e = H.escolhas || {};
  const linhas = [
    H.padrao ? 'Padrão (sem save da T2 aqui)' : H.pulouT2 ? 'Da Temporada 1 (pulou a T2)' : 'Da Temporada 2',
    G.name + ' · ' + nomeForma3(),
    ...G.grupo3.map(m => '  ' + m.nome + '  nv ' + m.lv),
    'Voz de âmbar: ' + G.nomeMoca];
  if (e.beijo) linhas.push('Lume: juntos');
  if (e.apagar) linhas.push('Lembranças: ' + (e.apagar === 'apagar' ? 'apagadas' : 'uma noite a mais'));
  V.scene = 'title';
  await panel(linhas, { title: 'Herança', x: 20, y: 90, w: 200 });
}
function nomeForma3() { const n = { arca: 'Arca', vazio: 'Vazio', carniceiro: 'Carniceiro', biblioteca: 'Biblioteca', abismo: 'Abismo', bastiao: 'Bastião', ferrao: 'Ferrão', proibido: 'Proibido', eclipse: 'Eclipse', constelacao: 'Constelação' }; return n[G.species] || 'Baú'; }
async function continuar3() {
  if ((G.flags || {}).c1Fim3) return fimDemo3();
  return capitulo1_3(true);
}
async function boot3() {
  V.wide = true;
  buildFont(); buildIcons(); resize(); setupTouch();
  await loadHeranca();
  await carregarIA3();
  aplicarHer2(lerHer2Local() || HER2_PADRAO);
  requestAnimationFrame(frame);
  titleFlow3();
}
