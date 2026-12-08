// ================= AS FORMAS DO BAÚ NA T3 (pedido do usuário: "capriche o máximo possível nas formas do baú da T3, pois
// depois delas, só vai faltar a mais forte, que vem na T4"; arte feita pelo usuário na IA de imagens, folhas no mesmo layout
// da do baú; descrições "bem poderosas para aquele universo"; AURA própria de cada uma no estilo das letras flutuantes).
//  - ARCA DO TESOURO DO DRAGÃO (Cap. 6, arco do dragão): o Juiz Ardósia entrega o TRIBUTO dos dragões ao baú onde o
//    filhote fez ninho. Fogo, ouro, escama. Aura: MOEDAS girando e LETRAS EM BRASA orbitando, brasas subindo.
//  - CAIXA DE PANDORA (Cap. 8, a forma do Pilar): a primeira tranca do mundo. Correntes, os males, e a Esperança no fundo.
//    Aura: LETRAS ACORRENTADAS que se soltam e viram névoa; uma letra dourada (o E da Esperança) nunca vai embora.
// As formas ficam GUARDADAS depois de conquistadas: na Casa do Baú, "Formas do baú" troca entre elas (e a de Escriba).
// Arte: IA3['d_*'] e IA3['p_*'] (t3_arte_formas6.js) entram no lugar de IA3['b_*'] quando a forma está ativa.

const FORMAS6 = {
  '': { nm: 'Escriba-Palimpsesto', curto: 'Escriba', tem: () => true, el: null, mult: {},
    d: 'A forma que veio do Vão: um baú que lê, escreve e reescreve. Letras vermelhas em volta, fome de página.',
    pas: 'Reescrever (fichas) e as técnicas da linha de Escriba.' },
  dragao: { nm: 'Arca do Tesouro do Dragão', curto: 'Arca do Dragão', tem: () => !!G.flags.formaDragao6, el: 'brasa',
    mult: { mhp: 1.18, atkF: 1.16, atkM: 1.12, defF: 1.22, defM: 1.12, ten: 4 },
    d: 'Os reinos antigos pagavam tributo aos dragões, e esse ouro nunca esfriou: está dentro dela. Tampa de escama mais velha que a Coroa, garras de ouro, e a fechadura é um olho de dragão que não dorme. Quem a vê aberta esquece o próprio nome por um segundo. Não é mais um baú que guarda coisas. É a Arca a quem os dragões pagavam pedágio.',
    pas: 'SANGUE DE TRIBUTO: fogo nela sai pela metade. NINHO: o filhote ao lado dela bate +15%.' },
  pandora: { nm: 'Caixa de Pandora', curto: 'Pandora', tem: () => !!G.flags.formaPandora6, el: 'vao',
    mult: { mhp: 1.26, atkF: 1.2, atkM: 1.3, defF: 1.16, defM: 1.26, ten: 7 },
    d: 'Antes da primeira porta, houve a primeira tranca. Os antigos fizeram uma caixa para guardar tudo o que o mundo não aguentava ter solto, e no fundo deixaram uma coisa só, pequena demais para ser vista. As correntes não a prendem: prendem o mundo do lado de fora, longe dela. Quando ela abre, até os Pilares dão um passo para trás. Quando fecha, sobra a única coisa que nenhum deles consegue tirar de ninguém.',
    pas: 'ESPERANÇA: uma vez por luta, quando cairia, uma luz pequena sai do fundo e o levanta com 40% da vida.' }
};
const forma6 = () => (G.flags && G.flags.forma6) || '';
const F6 = () => FORMAS6[forma6()] || FORMAS6[''];

// ---------- a arte: troca os quadros b_* pelos da forma ----------
let IA3B6 = null, IA3F6 = null;
function syncForma6() {
  if (!IA3ok) return; const f = forma6(); if (IA3F6 === f) return;
  if (!IA3B6) { IA3B6 = {}; for (const k of Object.keys(IA3)) if (k.startsWith('b_')) IA3B6[k] = IA3[k]; }
  const pre = f === 'dragao' ? 'd_' : f === 'pandora' ? 'p_' : null;
  for (const k in IA3B6) { const s = k.slice(2); IA3[k] = pre && IA3[pre + s] && IA3[pre + s].length ? IA3[pre + s] : IA3B6[k]; }
  if (pre) { const ab = IA3[pre + 'frente_abre'], ex = IA3[pre + 'expr']; IA3.b_expr = [ab[0], ab[1], ex[2], ex[3], ex[4]]; }   // retrato: tampa fechada / aberta falando
  IA3F6 = f;
}
{ const _c6 = carregarIA3; carregarIA3 = function () { return _c6.apply(this, arguments).then(r => { syncForma6(); return r; }); }; }
{ const _s6 = sprBau3; sprBau3 = function () { syncForma6(); return _s6.apply(this, arguments); }; }
{ const _a6 = atorEu; atorEu = function () { const a = _a6.apply(this, arguments); if (a && a.img) { const f = a.img; a.img = t => { syncForma6(); return f(t); }; } return a; }; }
{ const _p6 = WHO.me.portrait; WHO.me.portrait = function () { syncForma6(); return _p6.apply(this, arguments); }; }
// parado: tampa entreaberta com os olhos (quadro 1 do "abrindo"), piscando com o quadro fechado
{ const _bp6 = bauParado6; bauParado6 = function (d, t) {
  syncForma6(); if (!forma6()) return _bp6.apply(this, arguments);
  const pisca = (t % 190) < 7;
  if (d === 'costas') return null;
  if (d === 'lado') { const c = iaq('b_lado_abre', pisca ? 0 : 1); return respira6f(c, t); }
  return respira6f(iaq('b_frente_abre', pisca ? 0 : 1), t);
}; }

// ---------- as AURAS (no lugar das letras vermelhas) ----------
const LET6 = 'ABCDEFGHIJLMNOPQRSTUVXZ';
function auraDragao6(x, y, t, raio = 14, n = 5, esc = 1) {
  const N = n + 1;
  for (let i = 0; i < N; i++) {
    const ph = ((t * 0.5 + i * 200 / N) % 200) / 200, a = ph * 9.4 + i * 1.3, r = (raio + 4) * esc, cx = x + Math.cos(a) * r, cy = y + Math.sin(a) * r * 0.35 - ph * 12 * esc, al = Math.sin(ph * 3.14);
    if (i % 2 === 0) {   // moeda de tributo girando
      const h = 3.2 * Math.max(0.6, esc), w = Math.max(0.5, Math.abs(Math.cos(t / 8 + i)) * h);
      bx.globalAlpha = al; bx.fillStyle = '#7a4a08'; bx.beginPath(); bx.ellipse(cx, cy, w + 0.8, h + 0.8, 0, 0, 7); bx.fill();
      bx.fillStyle = '#ffd24a'; bx.beginPath(); bx.ellipse(cx, cy, w, h, 0, 0, 7); bx.fill(); if (w > 1.6) { bx.fillStyle = '#fff3b0'; bx.fillRect(Math.round(cx - w * 0.4), Math.round(cy - h * 0.5), 1, 1); }
      bx.globalAlpha = 1;
    } else txt(LET6[(i * 5 + (t / 50 | 0)) % LET6.length], cx, cy - 4, { col: ((t / 6 + i) | 0) % 2 ? '#ffcf4a' : '#ff8a3a', alpha: al * 0.95 });
  }
  for (let i = 0; i < 4; i++) { const ph = ((t * 0.9 + i * 53) % 100) / 100; bx.globalAlpha = (1 - ph) * 0.8; bx.fillStyle = i % 2 ? '#ff8a3a' : '#ffd060'; bx.fillRect(Math.round(x + Math.sin(t / 13 + i * 2) * raio * 0.7 * esc), Math.round(y + 10 * esc - ph * 36 * esc), 1, 1); }
  bx.globalAlpha = 1;
}
function auraPandora6(x, y, t, raio = 14, n = 5, esc = 1) {
  for (let i = 0; i < n; i++) {
    const ph = ((t * 0.45 + i * 200 / n) % 200) / 200, a = ph * 6.28 + i * 1.7, r = (raio + ph * 6) * esc, cx = x + Math.cos(a) * r, cy = y + 4 * esc - ph * 30 * esc;
    const preso = ph < 0.62, al = preso ? Math.sin(Math.min(1, ph / 0.62) * 1.57) : Math.max(0, 1 - (ph - 0.62) / 0.38);
    if (preso) { for (let j = 1; j < 6; j++) { bx.globalAlpha = al * 0.85; bx.fillStyle = j % 2 ? '#a8a8b8' : '#5a5a68'; bx.fillRect(Math.round(x + (cx + 3 - x) * j / 6), Math.round(y + (cy + 3 - y) * j / 6), 1, 1); } }
    else for (let j = 0; j < 3; j++) { bx.globalAlpha = al * 0.45; bx.fillStyle = j % 2 ? '#8a4ac8' : '#4a2a6a'; bx.fillRect(Math.round(cx + Math.sin(t / 7 + i + j) * 4), Math.round(cy + 2 - j * 3 - (ph - 0.62) * 10), 2, 2); }
    bx.globalAlpha = 1;
    txt(LET6[(i * 7 + (t / 70 | 0)) % LET6.length], cx, cy, { col: preso ? '#b080f0' : '#6a4a9a', alpha: al * 0.95 });
  }
  const pu = 0.65 + Math.sin(t / 18) * 0.35; luz3(x, y + 12 * esc, Math.max(5, 10 * esc), '#ffd060', 0.3 * pu);
  txt('E', x - 3, y + 8 * esc, { col: '#ffe080', alpha: pu });
}
{ const _l6 = letrasPalimpsesto3; letrasPalimpsesto3 = function (x, y, t, raio, n, esc) {
  const f = forma6(); if (f === 'dragao') return auraDragao6.apply(this, arguments); if (f === 'pandora') return auraPandora6.apply(this, arguments); return _l6.apply(this, arguments);
}; }

// ---------- atributos e passivas na luta ----------
{ const _nu6 = novaUnidade; novaUnidade = function (base, lado, x, y) {
  if (base && base.id === 'bau' && lado === 'p' && forma6()) { const M = F6().mult, b = Object.assign({}, base); for (const k of ['mhp', 'atkF', 'atkM', 'defF', 'defM']) if (M[k]) b[k] = Math.round((b[k] || 0) * M[k]); if (M.ten) b.ten = (b.ten || 0) + M.ten; b.forma6 = forma6(); return _nu6.call(this, b, lado, x, y); }
  return _nu6.apply(this, arguments);
}; }
{ const _dn6 = dano; dano = function (u, d, cor, o) {
  if (u && u.forma6 === 'dragao' && TIPO3 === 'brasa' && u.lado === 'p') d = Math.max(1, Math.round(d * 0.5));
  const esp = u && u.forma6 === 'pandora' && !u.esperanca6 && u.hp > 0 && u.hp - d <= 0;
  if (esp) d = Math.max(0, u.hp - 1);
  const r = _dn6.call(this, u, d, cor, o);
  if (esp) { u.esperanca6 = true; u.hp = Math.round(u.mhp * 0.4); limparEst3(u); AR.fx.push({ k: 'sigilo', x: cxu(u), y: cyu(u) - 14, c: '#ffe080', t: 0 }); num(u, 'ESPERANÇA', '#ffe080'); falaArena('Do fundo da caixa, uma luz pequena sobe. ESPERANÇA.'); sfx('heal'); for (let i = 0; i < 14; i++) poeira3(cxu(u), cyu(u) - 10, 1, '#ffe080', { g: -0.05, v: 1.2 }); }
  return r;
}; }
{ const _g6 = golpe; golpe = async function (a, d, pow) {
  if (a && a.id === 'filhote' && a.lado === 'p' && AR.u.some(q => q.forma6 === 'dragao' && q.hp > 0 && ad(q, a) <= 1)) arguments[2] = pow * 1.15;
  return _g6.apply(this, arguments);
}; }

// ---------- as técnicas ----------
const area3x3_6 = (u, x, y) => { const L = []; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) if (dentro(x + i, y + j)) L.push([x + i, y + j]); return L; };
const RUINS6 = ['queimando', 'lento', 'fraco', 'tonto', 'marcado', 'quebrado', 'selado'];
Object.assign(TEC3, {
  // ---- ARCA DO TESOURO DO DRAGÃO ----
  chuvaTributo: { quem: 'bau', forma: 'dragao', nm: 'Chuva de Tributo', ac: 5, pm: 24, rec: 3, alc: [2, 5], alvo: 'casa', d: 'Abre a tampa para o céu: o ouro dos reinos antigos cai em brasa (3x3, fogo x0.9). Pode QUEIMAR.',
    area: area3x3_6,
    run: async (u, x, y, casas) => { sfx('rune'); for (let i = 0; i < 18; i++) AR.fx.push({ k: 'proj', a: { x: cx3(x) + rand(-30, 30), y: pyc(x, y) - 90 }, b: { x: cx3(x) + rand(-18, 18), y: pyc(x, y) - 4 }, t: -i, c: i % 3 ? '#ffd24a' : '#ff8a3a' }); await wait(22); shake(6); TIPO3 = 'brasa';
      for (const [a, b] of casas) { const o = unidadeEm(a, b); if (o && o.lado !== u.lado) { await golpe(u, o, 0.9, true, true); aplicarEst3(o, 'queimando', 2, 60); } poeira3(cx3(a), pyc(a, b) - 4, 3, '#ffd24a', { v: 1.2 }); } TIPO3 = 'fisico'; } },
  halitoFechadura: { quem: 'bau', forma: 'dragao', nm: 'Hálito da Fechadura', ac: 4, pm: 18, rec: 2, alc: [1, 1], alvo: 'casa', d: 'O olho da fechadura abre e sopra: fogo em linha reta por 4 casas (x1.1). QUEIMA forte.',
    area: (u, x, y) => { const dx = Math.sign(x - u.x), dy = Math.sign(y - u.y), L = []; for (let i = 1; i <= 4; i++) { const a = u.x + dx * i, b = u.y + dy * i; if (!dentro(a, b) || ['pedra'].includes(terreno(a, b))) break; L.push([a, b]); } return L; },
    run: async (u, x, y, casas) => { sfx('rune'); TIPO3 = 'brasa'; for (const [a, b] of casas) { for (let i = 0; i < 4; i++) poeira3(cx3(a), pyc(a, b) - 10, 1, i % 2 ? '#ff8a3a' : '#ffd060', { v: 1.4, g: -0.03 }); await wait(3); const o = unidadeEm(a, b); if (o && o.lado !== u.lado) { await golpe(u, o, 1.1, true, true); aplicarEst3(o, 'queimando', 3, 75); } } TIPO3 = 'fisico'; } },
  guardaOuro: { quem: 'bau', forma: 'dragao', nm: 'Guarda de Ouro', ac: 3, pm: 16, rec: 4, alvo: 'si', d: 'Moedas viram escudo: aliados a até 2 levam METADE do próximo golpe; a Arca devolve uma mordida.',
    run: async (u) => { sfx('guard'); for (const o of AR.u) if (o.lado === 'p' && o.hp > 0 && ad(o, u) <= 2) { o.st.vela = 1; num(o, 'OURO', '#ffd24a'); for (let i = 0; i < 6; i++) poeira3(cxu(o), cyu(o) - 10, 1, '#ffd24a', { g: -0.03 }); } u.st.reflete = 1; await wait(12); } },
  ninhoMorno: { quem: 'bau', forma: 'dragao', nm: 'Ninho Morno', ac: 3, pm: 14, rec: 3, alc: [0, 2], alvo: 'ali', d: 'A tampa vira ninho quente. No FILHOTE: cura 35%, +20% de dano e Seiva. Nos outros: cura 20% e tira frio e fogo.',
    run: async (u, o) => { const fil = o.id === 'filhote', h = Math.round(o.mhp * (fil ? 0.35 : 0.2)); o.hp = Math.min(o.mhp, o.hp + h); num(o, '+' + h, '#8aff9a'); o.st.queimando = 0; o.st.congelado = 0; o.st.lento = 0; if (fil) { aplicarEst3(o, 'grito', 2, 100, true); aplicarEst3(o, 'regen', 2, 100, true); num(o, 'NINHO', '#ffb050'); } sfx('heal'); for (let i = 0; i < 10; i++) poeira3(cxu(o), cyu(o) - 8, 1, i % 2 ? '#ffb050' : '#ffe8a0', { g: -0.04 }); await wait(14); } },
  // ---- CAIXA DE PANDORA ----
  soltarMales: { quem: 'bau', forma: 'pandora', nm: 'Soltar os Males', ac: 6, pm: 34, rec: 4, alvo: 'si', d: 'Abre a caixa: os males saem em névoa e cada inimigo a até 4 pega DOIS estados ruins (queima, lento, fraco, tonto, marcado, quebrado, selado).',
    run: async (u) => { AR.fx.push({ k: 'vao', x: u.x, y: u.y, t: 0 }); sfx('rune'); shake(8); await wait(16); TIPO3 = 'vao';
      for (const o of AR.u.slice()) if (o.hp > 0 && o.lado !== u.lado && ad(o, u) <= 4) { for (let i = 0; i < 8; i++) poeira3(cxu(o), cyu(o) - 10, 1, i % 2 ? '#8a4ac8' : '#3a1a5a', { v: 1.1 }); await golpe(u, o, 0.5, true, true); const L = RUINS6.slice().sort(() => Math.random() - 0.5).slice(0, 2); for (const k of L) aplicarEst3(o, k, 2, 80); }
      TIPO3 = 'fisico'; } },
  correnteSelo: { quem: 'bau', forma: 'pandora', nm: 'Corrente do Primeiro Selo', ac: 4, pm: 20, rec: 3, alc: [1, 4], visao: true, alvo: 'ini', d: 'A corrente que prendia o mundo prende UM: ENRAIZADO e SELADO (sem passos, sem magia).',
    run: async (u, o) => { AR.fx.push({ k: 'proj', a: { x: cxu(u), y: cyu(u) - 10 }, b: { x: cxu(o), y: cyu(o) - 10 }, t: 0, c: '#a8a8b8' }); sfx('guard'); await wait(8); await golpe(u, o, 0.8, true, true); aplicarEst3(o, 'enraizado', 2, 95); aplicarEst3(o, 'selado', 1, 90); } },
  tampaFim: { quem: 'bau', forma: 'pandora', nm: 'Tampa do Fim', ac: 6, pm: 45, rec: 6, alc: [1, 1], alvo: 'ini', d: 'SUPER: a caixa fecha sobre o alvo (x2.6). Se ele tiver 2 ou mais males, a tampa pesa o mundo inteiro (x3.4).',
    run: async (u, o) => { const n = RUINS6.filter(k => o.st[k]).length + (o.st.enraizado ? 1 : 0); AR.fx.push({ k: 'vao', x: o.x, y: o.y, t: 0 }); shake(12); sfx('crit'); await wait(12); TIPO3 = 'vao'; await golpe(u, o, n >= 2 ? 3.4 : 2.6, true); TIPO3 = 'fisico'; if (n >= 2) falaArena('A tampa fecha com o peso dos males que ele carrega.'); } },
  luzFundo: { quem: 'bau', forma: 'pandora', nm: 'O Que Ficou no Fundo', ac: 4, pm: 26, rec: 5, alvo: 'si', d: 'Mostra a luz pequena: o grupo inteiro cura 22% e perde os estados ruins.',
    run: async (u) => { sfx('heal'); for (const o of AR.u) if (o.lado === 'p' && o.hp > 0) { const h = Math.round(o.mhp * 0.22); o.hp = Math.min(o.mhp, o.hp + h); limparEst3(o); num(o, '+' + h, '#ffe080'); for (let i = 0; i < 5; i++) poeira3(cxu(o), cyu(o) - 10, 1, '#ffe080', { g: -0.05 }); } await wait(16); } }
});
{ const _t6 = tecsDe3; tecsDe3 = function (u) { const L = _t6.apply(this, arguments); return L.filter(k => { const T = TEC3[k]; return !T.forma || (u && !u.humano && u.id === 'bau' && T.forma === forma6()); }); }; }

// ---------- a tela das formas (na Casa do Baú) ----------
async function telaFormas6() {
  syncForma6();
  for (;;) {
    const ks = Object.keys(FORMAS6), ops = ks.map(k => { const F = FORMAS6[k], ok = F.tem(); return { k, label: (forma6() === k ? '> ' : '') + (ok ? F.nm : '? ? ?'), d: ok ? F.d + '  [' + F.pas + ']' : 'Ainda não. Tem forma que só vem quando a história deixa.', disabled: !ok }; });
    const i = await list({ x: -OXW() + Math.max(6, (W - 230) / 2), y: 30, w: 230, title: 'Formas do baú', items: ops, desc: n => ops[n] && ops[n].d, descY: 150, allowDisabled: true });
    if (i < 0) return;
    const k = ops[i].k; if (!FORMAS6[k].tem() || k === forma6()) continue;
    G.flags.forma6 = k || 0; syncForma6(); sfx('rune'); shake(5);
    await say(k === 'dragao' ? '* A tampa racha em escamas. O ouro acorda lá dentro, morno. A fechadura abre um olho.' : k === 'pandora' ? '* As correntes chegam antes dela, sozinhas, e se enrolam. Lá no fundo, uma luz pequena.' : '* As escamas e as correntes caem como pele velha. As letras vermelhas voltam a girar.');
    salvar3(); return;
  }
}
// ---------- A EVOLUÇÃO: ARCA DO TESOURO DO DRAGÃO ----------
INIM3.sarcaAdulta = Object.assign({}, INIM3.sarca, { nome: 'Sarça, Guardiã do Tributo', mhp: 8400, atkF: 164, atkM: 150, defF: 60, defM: 54, vel: 15, ten: 30, des: 16 });
INIM3.wyrmTributo = Object.assign({}, INIM3.wyrm, { nome: 'Wyrm do Tributo', mhp: 3000, atkF: 148, atkM: 80, defF: 54, defM: 44 });
Object.assign(RES3, { sarcaAdulta: RES3.sarca, wyrmTributo: RES3.wyrm }); Object.assign(ESC3, { sarcaAdulta: 99, wyrmTributo: 99 });
Object.assign(FRAQ_FIS3, { sarcaAdulta: [], wyrmTributo: ['perfura'] }); Object.assign(XP3, { sarcaAdulta: 900, wyrmTributo: 320 }); Object.assign(COBRE3, { sarcaAdulta: 0, wyrmTributo: 60 });
Object.assign(MOVES3, { sarcaAdulta: MOVES3.sarca.concat([{ nm: 'Sopro do Tributo', alc: [1, 4], pow: 1.0, tipo: 'brasa', largo: true, def: { k: 'desvio' }, st: ['queimando', 2, 70], p: 2, rec: 3 }]), wyrmTributo: MOVES3.wyrm });
const EVO6 = { flash: 0, ouro: 0, part: [] };
function bgTesouro6(t) {
  bgNinho3(t);
  // o monte do tributo no fundo: ouro, cálices, coroas de reinos que já não existem
  const cx = W / 2, by = 150; bx.fillStyle = '#8a5a10'; bx.beginPath(); bx.ellipse(cx, by + 6, 150, 34, 0, Math.PI, 0); bx.fill();
  for (let i = 0; i < 160; i++) { const a = (i * 2.399) % 3.14, r = (i * 37) % 140, x = cx + Math.cos(a + 3.14) * r, y = by + 4 - Math.sin(a) * r * 0.22; bx.fillStyle = (i + (t / 12 | 0)) % 23 === 0 ? '#fff6c0' : i % 3 ? '#ffd24a' : '#e8a830'; bx.fillRect(Math.round(x), Math.round(y), 2, 1); }
  for (const [x, y, k] of [[cx - 80, by - 12, 'c'], [cx + 60, by - 16, 'k'], [cx - 20, by - 22, 'k'], [cx + 100, by - 6, 'c']]) { bx.fillStyle = '#e8b040'; if (k === 'c') { bx.fillRect(x, y, 6, 8); bx.fillRect(x - 2, y, 10, 2); bx.fillRect(x + 2, y + 8, 2, 3); bx.fillRect(x, y + 11, 6, 1); } else { bx.fillRect(x, y + 4, 12, 4); for (let j = 0; j < 3; j++) bx.fillRect(x + j * 5, y, 2, 4); bx.fillStyle = '#c83a3a'; bx.fillRect(x + 5, y + 5, 2, 2); } }
  luz3(cx, by - 6, 120, '#ffb040', 0.16 + Math.sin(t / 20) * 0.03);
  if (EVO6.ouro) { if (EVO6.ouro > 0) EVO6.ouro--; for (let i = 0; i < 4; i++) EVO6.part.push({ x: cx + rand(-150, 150), y: by - rand(0, 20), tx: W / 2 + (96 - 120) * 1.45, ty: 150, k: 0 }); }
  for (const p of EVO6.part) { p.k += 0.03; const x = p.x + (p.tx - p.x) * p.k, y = p.y + (p.ty - p.y) * p.k - Math.sin(p.k * 3.14) * 50; bx.fillStyle = p.k > 0.8 ? '#fff6c0' : '#ffd24a'; bx.fillRect(Math.round(x), Math.round(y), 2, 2); }
  EVO6.part = EVO6.part.filter(p => p.k < 1);
  if (EVO6.flash > 0) { bx.globalAlpha = Math.min(1, EVO6.flash / 30); bx.fillStyle = '#fff4d0'; bx.fillRect(0, 0, W, H); bx.globalAlpha = 1; EVO6.flash--; }
}
HIST_EXTRA3.push(() => { const F = G.flags; if (!F.c5Fim3 || F.formaDragao6 || !filhote3() || !F.casaBau6) return null; return { nm: 'Um recado do Norte', d: 'O Brann voltou. Ele não tira o capacete para ninguém. Tirou para dar o recado.', run: evoluirDragao6 }; });
async function evoluirDragao6() {
  const nf = (filhote3() || {}).nome || 'o filhote';
  G.humano3 = false;
  cena3(t => bgVale3(t, 'tarde'), [atorEu(96, 178), atorLume3(132, 176), { x: 186, y: 184, img: t => brannArt(Math.floor(t / 40)) }]); await fadeIn(16);
  await say('* O Brann chega a pé, com neve derretida até a cintura, e tira o capacete na frente da Casa do Baú. O vale inteiro para de respirar. Ninguém nunca viu a cara dele.');
  await say('O Juiz chama. — Não é favor. Não é prova. É dívida. E ele odeia dever.', 'brann');
  await say('Dívida de quê? A gente nem pagou o dente ainda.', 'lume');
  await say('Dívida de dois mil anos. — Ele vai explicar. Ele explica tudo devagar. Leva casaco.', 'brann');
  await fadeOut(16);
  cena3(t => bgTesouro6(t), [atorEu(96, 182), atorLume3(132, 180), { x: 66, y: 182, img: t => sprFilhote3(t) }, { x: 186, y: 184, img: t => brannArt(Math.floor(t / 40)) }]); await fadeIn(24);
  await say('* No fundo do Ninho, atrás da cabeça do Juiz, tem uma porta que nenhum dragão abre. Hoje ela está aberta.');
  await say('* Lá dentro: OURO. Um morro de ouro. Moedas de reinos que já não existem, coroas de reis que ninguém lembra o nome, cálices, escudos, uma espada do tamanho de uma ponte. E calor. O ouro está MORNO.');
  await say('Antes da Coroa, antes das cidades, os povos pagavam TRIBUTO aos dragões. Ouro, para não serem queimados. — Foi isso que nos disseram. É mentira.', 'juiz');
  await say('Nós não comíamos o ouro, mímico. Nós o REPASSÁVAMOS. Para quem guardava o mundo antes de nós. Coisas que abriam e fechavam. Coisas parecidas com você.', 'juiz');
  await say('A última delas fechou a tampa há dois mil anos e não abriu mais. Desde então o tributo fica aqui. Sem dono. Esquentando sozinho. Esperando.', 'juiz');
  await say('[Ele está dizendo que o seu... tipo... já existiu. Eu estou registrando. Eu estou registrando com a mão tremendo.]', 'sis');
  await say('E por que eu? Eu sou um baú que morde.', 'me');
  await say('Porque ' + nf + ' escolheu a sua tampa para nascer. Um dragão escolhe o ninho uma vez só na vida. Ele escolheu você. — O ouro vai atrás do dragão. Sempre foi assim.', 'juiz');
  await say('Mas o tributo não se entrega. Se TOMA. — Sarça. Wyrm mais velho. Guardem o que é nosso. — Quando a Sarça sangrar a metade, acabou. Se ele levar, levou.', 'juiz');
  await say('Eu cresci. Você vai ver o quanto. — E dessa vez eu não vou fingir que tropecei.', 'sarca');
  G.flags.provaTributo6 = 1;
  const r = await lutaVila3({ inimigos: ['sarcaAdulta', 'wyrmTributo'], seed: 6601, bioma: 'pedreira', ninho: true, bgPerda: t => bgTesouro6(t), hora: 13 * 60, obrigatoria: true, tensao: 10, rende: { sarcaAdulta: 0.5 } });
  cena3(t => bgTesouro6(t), [atorEu(96, 182), atorLume3(132, 180), { x: 66, y: 182, img: t => sprFilhote3(t) }, { x: 186, y: 184, img: t => brannArt(Math.floor(t / 40)) }]); await fadeIn(16);
  await say('* A Sarça deita no ouro, ofegando fumaça, e ri. O wyrm abre caminho, rosnando baixo. O Juiz fecha e abre o olho uma vez, devagar. É o jeito dele de se curvar.');
  await say('Levou. — Então leva TUDO.', 'juiz');
  await say('* Você abre a tampa. E o morro de ouro se levanta.');
  EVO6.ouro = 140; sfx('rune'); shake(10);
  await say('* As moedas sobem como enxame, um rio de ouro morno atravessando o Ninho, e entram. Todas. As coroas. Os cálices. A espada do tamanho de uma ponte. Você não sabia que cabia. Você nunca sabe o que cabe.');
  await say('[O fundo dele... não tem fundo. Nunca teve. Mas agora tem CHÃO. Chão de ouro.]', 'sis');
  await say('* E o calor não para no ouro. Ele sobe pela madeira. A madeira racha, e por baixo dela não tem madeira: tem ESCAMA. Vermelha, mais velha que a Coroa.');
  EVO6.flash = 60; sfx('crit'); shake(16); await wait(20);
  G.flags.formaDragao6 = true; G.flags.forma6 = 'dragao'; syncForma6();
  await wait(40);
  await say('* As garras de ouro rasgam o chão. A fechadura se fecha num olho de réptil, pupila em fenda. Chifres de ouro crescem dos cantos da tampa.');
  await say('* Lá no fundo, o tributo de mil reinos queima sem consumir.');
  await say('[ARCA DO TESOURO DO DRAGÃO. — Os reinos antigos pagavam ao dragão. O dragão pagava a ELA. Quem a vê aberta esquece o próprio nome por um segundo. Eu esqueci o meu. Eu tive que ler de volta.]', 'sis');
  await say('Você... ficou ENORME. E VERMELHO. E... — Você tá quente. Você tá quente igual eu.', 'lume');
  await say('* ' + nf + ' pula para dentro da tampa sem pedir licença, se enrola no ouro e dorme na hora. Ninho morno.');
  await say('Agora sim, um tesouro com dragão dentro. — Do jeito certo. Do jeito antigo.', 'juiz');
  await say('[A sua forma nova, e eu já sei de cor: CHUVA DE TRIBUTO (ouro em brasa, 3x3), HÁLITO DA FECHADURA (fogo em linha), GUARDA DE OURO (escudo de moedas) e NINHO MORNO (o filhote cura e bate mais). SANGUE DE TRIBUTO: fogo nela sai pela metade. Na CASA DO BAÚ, "Formas do baú" troca de forma quando quiser.]', 'sis');
  await fadeOut(16); salvar3();
  return 'saiu';
}
// CAIXA DE PANDORA: a evolução entra no Cap. 8 (a forma do Pilar); G.flags.formaPandora6 = true; G.flags.forma6 = 'pandora'.
