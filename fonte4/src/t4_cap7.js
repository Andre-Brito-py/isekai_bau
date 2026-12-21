// ================= T4 · CAPÍTULO 7 — O ARQUIVO DOS NOMES RISCADOS =================
// Debaixo de Auren parada, o Grande Arquivo. Capítulo de FURTIVIDADE: o NINAR (no bolso; a Caixa canta, ou o Beto se a Caixa
// não estiver guardada) faz dormir por 30 s toda patrulha a até 6 casas: dá para passar sem lutar. O TINTEIRO (Guardado do
// NOME), livre há séculos, dirige o CARTÓRIO SEM NOME (escribas que reescrevem tratados para quem paga; aliado de Corvalha).
// Etapas (G.flags.c7m4): 0 a dívida do Rafa (ele volta, no Campo; a DOBRA DO RAFA leva a Auren parada) · 1 o Grande Arquivo
// (Salão de Leitura → Estantes Infinitas; 3 FICHAS abrem a porta do Cartório) · 2 o Cartório Sem Nome (o Escrivão-Chefe: o
// Tinteiro só recebe quem tem NOME no Livro; o seu foi riscado quando você morreu) · 3 a Sala dos Nomes (a sua ficha, com o
// nome da Terra riscado: "falecido"; a do Brann, riscada com tinta fresca; mini-chefe A ARQUIVISTA PARADA, rende) · 4 a
// Escrivaninha: o Tinteiro vende as duas linhas arrancadas da profecia por um PREÇO POLÍTICO (preco7 'cartorio' | 'corvalha');
// o SUL PARADO vem recolher o Tinteiro (chefe; o Tinteiro RISCA o nome dele de 3 em 3 rodadas: sem técnicas por 2). As linhas:
// "e só uma boca que não engole / guarda o último fôlego sem o prender". O Rafa CONFESSA (trato com Ermo; o trem foi isca: Ermo
// precisava de gente que reconhecesse o baú) e, com o Tinteiro, DEVOLVE O NOME DO BRANN (nomeBrann7). Depois: o que fazer com
// Auren (auren7 'anexar' | 'proteger' | 'devolver'). Técnica dupla ME EMPRESTA VINTE (vinte7). · 5 fim.
// Extras: os Porões (Traça Gigante e Livro Mordedor, capturáveis), Balcão de Certidões (Certidão Falsa), 4 baús.
GRUPO12.arquivo7 = ['arquivoA', 'arquivoB', 'arquivoC', 'arquivoD', 'arquivoE', 'poroes7'];
TEMA12.arquivo7 = { base: ',', cor: { ',': '#5a4434', 'X': '#1e1612', '~': '#2a3a4a', 'W': '#5a4434', ';': '#4a3a2a' } };
const c7 = () => G.flags.c7m4 || 0;
let FALA_TI7 = '';
{ const _sayT = say; say = function (text, who) { if (who === 'tinteiro7') FALA_TI7 = text; return _sayT.apply(this, arguments); }; }
WHO.tinteiro7 = { name: () => 'O Tinteiro', voice: () => sfx('blip', 520), col: '#b8c0f0', portrait: () => { const L = IA3.ti_l_rosto; if (!L || !L.length) return rosto4('escriba'); const s = FALA_TI7;
  let i = 0; if (/Excelente|Agora sim|Interessante/.test(s)) i = 3; else if (/falta de educação|odeio/.test(s)) i = 5; else if (/\?/.test(s)) i = 2; else if (/profecia|linhas/.test(s)) i = 1; return L[Math.min(i, L.length - 1)]; } };
WHO.escriba7 = { name: () => 'O Escrivão-Chefe', voice: () => sfx('blipLow', 330), col: '#d8ccb0', portrait: () => rosto4('escriba') };
WHO.aurelia7 = { name: () => 'Dona Aurélia, a Arquivista', voice: () => sfx('blip', 440), col: '#e0d0c0', portrait: () => rosto4('velha') };
const ehArq7 = () => REINO4.grupo === 'arquivo7';
EST3.riscado = { nm: 'Nome Riscado', c: '#3a3a8a', d: 'O nome dele foi riscado: sem técnicas (só o ataque básico).' };
{ const _td7 = tecsDe3; tecsDe3 = function (u) { const L = _td7.apply(this, arguments); if (u && u.st && u.st.riscado) return []; return L; }; }
{ const _ia7 = iaTurno; iaTurno = async function (e) { if (e && e.st && e.st.riscado && MOVES3[e.id] && MOVES3[e.id].length > 1) { const L = MOVES3[e.id]; MOVES3[e.id] = [L[0]]; try { return await _ia7.apply(this, arguments); } finally { MOVES3[e.id] = L; } } return _ia7.apply(this, arguments); }; }
// ---------- arte ----------
function tinteiroArt7(f, s) {   // o Tinteiro, LIVRE (provisório até a folha do usuário): figura alta de tinta viva, túnica de pergaminho, cabeça de tinteiro
  const L = IA3.ti_l_frente; if (L && L.length) return escH5(iaq('ti_l_frente', f % 4), 76);
  const k = 'tin7' + (f % 2) + (s || ''); if (A3[k]) return A3[k]; const P = new Pix(40, 74), b = f % 2, T = ramp('#1a2240'), Pg = ramp('#e8dcc0');
  P.ball(20, 50, 12, 22, Pg, { amb: 0.4 }); for (let i = 0; i < 6; i++) P.rect(10 + i * 4, 40 + (i * 7) % 26, 2, 3, '#1a2240'); P.rect(9, 64, 22, 8, Pg[1]);
  P.ball(20, 18, 9, 11, ramp('#2a3a5a'), { amb: 0.6 }); P.rect(14, 6, 12, 4, '#c8d0dc'); P.rect(19, 0, 2, 7, '#e8e0d0'); P.rect(21, 0, 4, 2, '#e8e0d0');
  P.ball(20, 19, 3, 3, ramp('#e8f0ff')); P.rect(19, 18, 2, 2, '#0a0a14'); P.rect(4, 34 + b, 5, 16, T[1]); P.rect(31, 34 - b, 5, 16, T[1]); P.rect(3, 50 + b, 2, 5, '#c8d0dc'); P.rect(35, 50 - b, 2, 5, '#c8d0dc');
  for (let i = 0; i < 5; i++) P.p(2 + i * 9, 6 + ((i * 11 + b * 4) % 30), '#3a4a8a'); return A3[k] = P.outline().canvas(); }
function bibliotecariaArt7(f, s) { const c = escH5(humano13('velha').s[f % 2] || humano13('velha').f[0], 46); return tint4(c, '#a8b8c8', 0.6); }
function carimboArt7(f, s) { const k = 'car7' + (f % 2) + (s || ''); if (A3[k]) return A3[k]; const P = new Pix(36, 48), b = f % 2, M = ramp('#6a3a2a');
  P.rect(14, 4, 8, 16, M[1]); P.ball(18, 5, 6, 4, M); P.rect(6, 20, 24, 8, '#3a2a22'); P.rect(4, 28 + b, 28, 14, '#8a2a2a'); P.rect(7, 31 + b, 22, 8, '#c84a4a'); P.rect(10, 33 + b, 4, 4, '#e8d8c0'); P.rect(20, 33 + b, 6, 2, '#e8d8c0');
  P.rect(12, 9, 2, 2, '#ffd060'); P.rect(22, 9, 2, 2, '#ffd060'); P.rect(6, 42, 6, 5, '#3a2a22'); P.rect(24, 42, 6, 5, '#3a2a22'); return A3[k] = P.outline().canvas(); }
function escrivaoArt7(f, s) { const c = escH5(humano13('escriba').s[f % 2] || humano13('escriba').f[0], 48); return tint4(c, '#2a2a5a', 0.35); }
function tracaGArt7(f, s) { const k = 'trg7' + (f % 2) + (s || ''); if (A3[k]) return A3[k]; const P = new Pix(44, 34), b = f % 2, A = ramp('#c8b898');
  P.ball(22, 18, 6, 10, ramp('#8a7a5a')); for (const d of [-1, 1]) { P.ball(22 + d * 12, 12 + b * 2, 10, 8, A, { amb: 0.6 }); for (let i = 0; i < 4; i++) P.rect(22 + d * (6 + i * 3), 9 + b * 2 + i, 2, 1, '#3a3a3a'); }
  P.rect(18, 4, 1, 6, '#6a5a3a'); P.rect(26, 4, 1, 6, '#6a5a3a'); P.rect(20, 13, 2, 2, '#2a2a2a'); P.rect(24, 13, 2, 2, '#2a2a2a'); return A3[k] = P.outline().canvas(); }
function livroMArt7(f, s) { const k = 'lvm7' + (f % 2) + (s || ''); if (A3[k]) return A3[k]; const P = new Pix(40, 34), b = f % 2, C = ramp('#7a2a3a');
  P.rect(4, 14 - b * 3, 32, 6, C[1]); P.rect(4, 20, 32, 10, C[2]); P.rect(6, 19, 28, 2, '#f0e8d0'); for (let i = 0; i < 6; i++) P.rect(8 + i * 4, 18 - b * 2, 2, 3, '#f8f8f0'); for (let i = 0; i < 6; i++) P.rect(8 + i * 4, 20, 2, 2, '#f8f8f0');
  P.rect(12, 9 - b * 3, 3, 3, '#ffd060'); P.rect(25, 9 - b * 3, 3, 3, '#ffd060'); P.rect(18, 24, 4, 3, '#e8c860'); P.rect(8, 30, 3, 4, '#3a1a1a'); P.rect(29, 30, 3, 4, '#3a1a1a'); return A3[k] = P.outline().canvas(); }
function arquivistaArt7(f, s) { const c = escH5(humano13('velha').f[f % 2] || humano13('velha').f[0], 78); return tint4(c, '#a8b8c8', 0.5); }
function bgArquivo7(t, luz) { bx.fillStyle = '#1e1612'; bx.fillRect(0, 0, W, H); for (let i = 0; i < 9; i++) { const x = i * W / 8 - 10; bx.fillStyle = '#3a2a1e'; bx.fillRect(x, 20, 40, 150); for (let j = 0; j < 8; j++) { bx.fillStyle = ['#7a2a3a', '#2a4a6a', '#5a6a3a', '#8a6a3a', '#4a3a5a'][(i + j) % 5]; bx.fillRect(x + 3, 26 + j * 18, 34, 14); bx.fillStyle = 'rgba(255,240,200,0.25)'; bx.fillRect(x + 6 + (j % 3) * 8, 26 + j * 18, 2, 14); } }
  bx.fillStyle = '#4a3424'; bx.fillRect(0, 170, W, H - 170); luz3(W / 2, 80, 150, '#ffd890', luz || 0.2); for (let i = 0; i < 30; i++) { bx.fillStyle = 'rgba(255,240,210,0.5)'; bx.fillRect((i * 61 + t / 3) % W, (i * 23) % 160, 1, 1); } vinheta3(0.55); }
function bgEscrivaninha7(t) { bgArquivo7(t, 0.3); bx.fillStyle = '#2a1a12'; bx.fillRect(W / 2 - 70, 120, 140, 40); bx.fillStyle = '#4a3020'; bx.fillRect(W / 2 - 74, 116, 148, 8); bx.fillStyle = '#e8dcc0'; bx.fillRect(W / 2 - 40, 108, 50, 10); bx.fillStyle = '#1a2240'; bx.fillRect(W / 2 + 20, 100, 12, 16); }
function bgCampoNoite7(t) { bgCampo6(t, 'noite'); }
{ const _da8 = decoArt12; decoArt12 = function (o, t, noite) {
  const P = (w, h) => { const c = mk(w, h); return [c, c.getContext('2d')]; };
  switch (o.k) {
    case 'estante7': { const w = (o.w || 4) * 16, h = (o.h || 2) * 16 + 28, k = 'est7' + w + 'x' + h + ((o.x + o.y) % 3); if (A3[k]) return A3[k]; const [c, g] = P(w, h); g.fillStyle = '#3a2a1e'; g.fillRect(0, 0, w, h); g.fillStyle = '#5a4030'; g.fillRect(0, 0, w, 3);
      for (let r = 0; r < 3; r++) { g.fillStyle = '#2a1c14'; g.fillRect(2, 5 + r * (h - 8) / 3, w - 4, (h - 8) / 3 - 2); for (let x = 3; x < w - 4; x += 4) { g.fillStyle = ['#7a2a3a', '#2a4a6a', '#5a6a3a', '#8a6a3a', '#4a3a5a', '#c8b890'][(x + r * 7 + o.x) % 6]; g.fillRect(x, 6 + r * (h - 8) / 3 + (x % 3), 3, (h - 8) / 3 - 4 - (x % 3)); } } return A3[k] = c; }
    case 'mesaLeitura7': { const [c, g] = P(64, 36); g.fillStyle = '#4a3020'; g.fillRect(0, 8, 64, 20); g.fillStyle = '#6a4a30'; g.fillRect(0, 6, 64, 4); g.fillStyle = '#e8dcc0'; g.fillRect(10, 8, 14, 10); g.fillRect(38, 10, 12, 8); g.fillStyle = '#ffd890'; g.fillRect(29, 0, 4, 8); g.fillStyle = '#3a2a1e'; g.fillRect(4, 28, 4, 8); g.fillRect(56, 28, 4, 8); return c; }
    case 'balcao7': { const w = (o.w || 6) * 16, [c, g] = P(w, 40); g.fillStyle = '#4a2a1e'; g.fillRect(0, 10, w, 30); g.fillStyle = '#7a4a2a'; g.fillRect(0, 8, w, 5); for (let x = 8; x < w - 8; x += 22) { g.fillStyle = '#e8dcc0'; g.fillRect(x, 0, 10, 9); g.fillStyle = '#1a2240'; g.fillRect(x + 12, 2, 4, 6); } return c; }
    case 'fichaV7': { if (G.flags['ficha7_' + o.x + '_' + o.y]) return null; const [c, g] = P(14, 10); g.fillStyle = '#f0e6c8'; g.fillRect(1, 1, 12, 8); g.fillStyle = '#3a3a8a'; g.fillRect(3, 3, 8, 1); g.fillRect(3, 5, 6, 1); g.fillStyle = 'rgba(255,240,180,' + (0.4 + 0.4 * Math.sin(t / 8)) + ')'; g.fillRect(0, 0, 14, 1); return c; }
    case 'carteira7': { const [c, g] = P(64, 32); g.fillStyle = '#3a2418'; g.fillRect(2, 10, 60, 16); g.fillStyle = '#5a3a22'; g.fillRect(0, 8, 64, 4); g.fillStyle = '#e8dcc0'; g.fillRect(14, 2, 20, 8); g.fillStyle = '#1a2240'; g.fillRect(40, 2, 4, 6); g.fillStyle = '#e8e0d0'; g.fillRect(42, 0, 1, 4); return c; }
    case 'gavetas7': { const w = (o.w || 8) * 16, h = (o.h || 3) * 16 + 16, k = 'gav7' + w + h; if (A3[k]) return A3[k]; const [c, g] = P(w, h); g.fillStyle = '#4a3020'; g.fillRect(0, 0, w, h);
      for (let y = 4; y < h - 6; y += 10) for (let x = 4; x < w - 10; x += 14) { g.fillStyle = '#6a4a30'; g.fillRect(x, y, 12, 8); g.fillStyle = '#c8a040'; g.fillRect(x + 5, y + 3, 2, 2); g.fillStyle = '#e8dcc0'; g.fillRect(x + 2, y + 1, 8, 1); } return A3[k] = c; }
    case 'pilhaPapel7': { const [c, g] = P(32, 30); for (let i = 0; i < 8; i++) { g.fillStyle = ['#e8dcc0', '#d8ccb0', '#f0e6d0'][i % 3]; g.fillRect(2 + (i % 3) * 2, 24 - i * 3, 26 - (i % 2) * 4, 4); } g.fillStyle = '#3a3a8a'; g.fillRect(8, 6, 12, 1); return c; }
  }
  return _da8.apply(this, arguments); }; }
{ const _pa8 = predioArt12; predioArt12 = function (p, noite) { if (p && p.e === 'escrivaninha7') { const k = 'escv7' + p.w; if (A3[k]) return A3[k]; const W0 = p.w * 16, H0 = p.h * 16 + 20, c = mk(W0, H0), g = c.getContext('2d');
    g.fillStyle = '#1e1612'; g.fillRect(0, 0, W0, H0); g.fillStyle = '#2a1a12'; g.fillRect(10, H0 - 50, W0 - 20, 40); g.fillStyle = '#4a3020'; g.fillRect(6, H0 - 54, W0 - 12, 8); for (let i = 0; i < 9; i++) { g.fillStyle = '#e8dcc0'; g.fillRect(16 + i * 18, H0 - 66 + (i % 3) * 3, 14, 12); }
    g.fillStyle = '#1a2240'; g.fillRect(W0 / 2 - 8, H0 - 80, 16, 24); g.fillStyle = '#c8d0dc'; g.fillRect(W0 / 2 - 9, H0 - 82, 18, 4); g.fillStyle = '#e8e0d0'; g.fillRect(W0 / 2 - 1, H0 - 110, 2, 28); for (let i = 0; i < 20; i++) { g.fillStyle = 'rgba(60,70,140,0.7)'; g.fillRect((i * 37) % W0, (i * 19) % (H0 - 90), 3, 4); } return A3[k] = c; }
  return _pa8.apply(this, arguments); }; }
Object.assign(HUM13, { escriba: { h: 49, skin: '#d8c0a0', hair: '#2a2a2a', top: '#d8ccb0', bottom: '#4a3a2a', hat: '#3a2a4a', coat: '#3a2a4a', extra: (P, o) => { if (o.view === 'f') { P.rect(o.cx - 4, o.hcY + 3, 3, 2, '#1a2240'); } } } });
Object.assign(NOME12, { escriba: 'Falar com o escriba' });
// ---------- inimigos ----------
Object.assign(INIM3, {
  bibliotecarioP: { nome: 'Leitora Parada', prendido4: true, mhp: 7600, atkF: 2400, atkM: 3600, defF: 60, defM: 90, vel: 11, ten: 30, des: 12, ps: 3, ia: 'longe', alcance: 3, spr: (t, s) => bibliotecariaArt7(Math.floor(t / 30), s), xp: 440 },
  carimbo7: { nome: 'Carimbo Vivo', mhp: 10800, atkF: 4000, atkM: 300, defF: 160, defM: 60, vel: 9, ten: 50, des: 8, ps: 3, ia: 'cao', spr: (t, s) => carimboArt7(Math.floor(t / 22), s), xp: 500 },
  escrivao7: { nome: 'Escrivão da Sombra', mhp: 7400, atkF: 1200, atkM: 3900, defF: 60, defM: 100, vel: 15, ten: 40, des: 18, ps: 4, ia: 'longe', alcance: 4, mago: { cor: '#3a4a9a', sig: 'Tinta', sin: 'Nome' }, spr: (t, s) => escrivaoArt7(Math.floor(t / 30), s), xp: 480 },
  tracaG7: { nome: 'Traça Gigante de Arquivo', cap: true, mhp: 6600, atkF: 900, atkM: 3700, defF: 50, defM: 90, vel: 17, ten: 20, des: 20, ps: 5, ia: 'longe', alcance: 3, spr: (t, s) => tracaGArt7(Math.floor(t / 10), s), xp: 420 },
  livroM7: { nome: 'Livro Mordedor', cap: true, mhp: 8400, atkF: 3800, atkM: 500, defF: 100, defM: 60, vel: 14, ten: 30, des: 14, ps: 4, ia: 'cao', spr: (t, s) => livroMArt7(Math.floor(t / 12), s), xp: 440 },
  arquivistaP7: { nome: 'A Arquivista Parada', chefe: true, prendido4: true, mhp: 23000, atkF: 3500, atkM: 4700, defF: 90, defM: 120, vel: 12, ten: 70, des: 14, ps: 3, ia: 'longe', alcance: 4, spr: (t, s) => arquivistaArt7(Math.floor(t / 36), s), xp: 4400 },
  sulParado7: { nome: 'O Sul Parado', chefe: true, mhp: 27500, atkF: 2900, atkM: 4400, defF: 90, defM: 110, vel: 13, ten: 90, des: 16, ps: 3, ia: 'longe', alcance: 5, mago: { cor: '#ffd8a0', sig: 'Brasa', sin: 'Calmaria' }, spr: (t, s) => escH5(sulArt6(Math.floor(t / 26)), 82), xp: 9500 }
});
Object.assign(RES3, { bibliotecarioP: { luz: -30 }, carimbo7: { fisico: 30, brasa: -40 }, escrivao7: { geada: -30 }, tracaG7: { brasa: -50 }, livroM7: { brasa: -50, fisico: 10 }, arquivistaP7: { luz: -30, brasa: -20 }, sulParado7: { brasa: 80, geada: -40, fisico: 10 } });
Object.assign(ESC3, { bibliotecarioP: 3, carimbo7: 4, escrivao7: 4, tracaG7: 3, livroM7: 3, arquivistaP7: 9, sulParado7: 12 });
Object.assign(FRAQ_FIS3, { bibliotecarioP: ['corte'], carimbo7: ['mordida'], escrivao7: ['corte'], tracaG7: ['corte'], livroM7: ['corte'], arquivistaP7: ['mordida'], sulParado7: ['corte'] });
Object.assign(XP3, { bibliotecarioP: 440, carimbo7: 500, escrivao7: 480, tracaG7: 420, livroM7: 440, arquivistaP7: 4400, sulParado7: 9500 });
Object.assign(COBRE3, { bibliotecarioP: 0, carimbo7: 80, escrivao7: 120, tracaG7: 20, livroM7: 40, arquivistaP7: 0, sulParado7: 0 });
Object.assign(DROP3, { carimbo7: [['frasco', 0.2]], escrivao7: [['tintaF4', 0.3], ['certidao7', 0.25]], tracaG7: [['pluma', 0.15]], livroM7: [['gole4', 0.3]], bibliotecarioP: [['velaB4', 0.2]] });
MOVES3.bibliotecarioP = [{ nm: 'Silêncio na Biblioteca', alc: [1, 3], pow: 0.9, tipo: 'luz', def: { k: 'desvio' }, st: ['selado', 1, 40], p: 3 }, { nm: 'Livro na Cabeça', alc: [1, 1], pow: 1.0, def: { k: 'anel' }, st: ['tonto', 1, 35], p: 2, rec: 2 }];
MOVES3.carimbo7 = [{ nm: 'INDEFERIDO', alc: [1, 1], pow: 1.15, def: { k: 'anel' }, st: ['caido', 1, 35], p: 3 }, { nm: 'Carimbo de Lacre', alc: [1, 1], pow: 0.8, def: { k: 'agarrao' }, prende: true, p: 2, rec: 2 }];
MOVES3.escrivao7 = [{ nm: 'Respingo de Tinta', alc: [1, 4], pow: 1.0, def: { k: 'desvio' }, st: ['azar', 1, 40], p: 3 }, { nm: 'Riscar o Nome', pag: 'Tinta + Nome', alc: [1, 4], pow: 0.7, def: { k: 'anel' }, st: ['riscado', 1, 55], p: 2, rec: 3 }];
MOVES3.tracaG7 = [{ nm: 'Pó de Página', alc: [1, 3], pow: 0.9, def: { k: 'desvio' }, st: ['tonto', 1, 35], p: 3 }, { nm: 'Comer o Feitiço', alc: [1, 3], pow: 0.7, def: { k: 'anel' }, st: ['selado', 1, 45], p: 2, rec: 2 }];
MOVES3.livroM7 = [{ nm: 'Mordida de Capa Dura', alc: [1, 1], pow: 1.1, def: { k: 'anel' }, p: 3 }, { nm: 'Fechar com Força', alc: [1, 1], pow: 0.8, def: { k: 'agarrao' }, prende: true, p: 2, rec: 2 }];
MOVES3.arquivistaP7 = [{ nm: 'Fichar', alc: [1, 4], pow: 1.0, tipo: 'luz', def: { k: 'desvio' }, st: ['marcado', 2, 70], p: 3 }, { nm: 'Arquivo Morto', alc: [1, 3], pow: 0.8, largo: true, def: { k: 'seq', n: 4 }, st: ['riscado', 1, 45], p: 2, rec: 2 }, { nm: 'A Estante Que Cai', alc: [1, 3], pow: 1.6, def: { k: 'desvio' }, prep: true, p: 1, rec: 4 }];
MOVES3.sulParado7 = [{ nm: 'Ar Quente Que Não Sobe', alc: [1, 5], pow: 1.0, tipo: 'brasa', def: { k: 'desvio' }, st: ['queimando', 2, 50], p: 3 }, { nm: 'A Canção Sem Vento', pag: 'Brasa + Calmaria', alc: [1, 5], pow: 0.8, largo: true, tipo: 'brasa', def: { k: 'seq', n: 5 }, st: ['lento', 1, 55], p: 2, rec: 2 },
  { nm: 'O Meio-Dia Parado', alc: [1, 4], pow: 1.75, tipo: 'brasa', def: { k: 'anel' }, prep: true, p: 1, rec: 4 }];
Object.assign(LUTA4, {
  leitores7: { nm: 'Leitoras Paradas', inimigos: ['bibliotecarioP', 'bibliotecarioP'], bioma: 'pedreira', seed: 7701 },
  leitores7b: { nm: 'Leitoras Paradas', inimigos: ['bibliotecarioP', 'carimbo7', 'bibliotecarioP'], bioma: 'pedreira', seed: 7702 },
  carimbos7: { nm: 'Carimbos Vivos', inimigos: ['carimbo7', 'bibliotecarioP'], bioma: 'pedreira', seed: 7703 },
  escrivaos7: { nm: 'Escrivães da Sombra', inimigos: ['escrivao7', 'escrivao7', 'carimbo7'], bioma: 'pedreira', seed: 7704 },
  tracas7: { nm: 'Traças Gigantes', inimigos: ['tracaG7', 'tracaG7'], bioma: 'pedreira', seed: 7705 },
  livros7: { nm: 'Livros Mordedores', inimigos: ['livroM7', 'livroM7', 'tracaG7'], bioma: 'pedreira', seed: 7706 },
  porao7: { nm: 'Bichos do Porão', inimigos: ['tracaG7', 'livroM7', 'livroM7'], bioma: 'pedreira', seed: 7707 }
});
{ const _lp7 = lutaPatrulha4; lutaPatrulha4 = async function (id) { if (ehArq7()) { const _lv = lutaVila3; lutaVila3 = cfg => _lv(Object.assign({}, cfg, { bgPerda: t => bgArquivo7(t), ally4: c7() >= 1 ? ['rafa'] : null })); try { return await _lp7.apply(this, arguments); } finally { lutaVila3 = _lv; } } return _lp7.apply(this, arguments); }; }
// criaturas novas (kits)
Object.assign(ARMA3, { tracaG7: { nm: 'Asa de Pó', min: 1, max: 3, forma: 'unico', pow: 0.95, mag: true }, livroM7: { nm: 'Capa Dura', min: 1, max: 1, forma: 'unico', pow: 1.05 } });
MAGICA_CRIA4.add('tracaG7');
Object.assign(TEC3, {
  c7_po: { quem: 'tracaG7', cria: true, nm: 'Pó de Página', ac: 3, pm: 0, rec: 0, alc: [1, 3], alvo: 'ini', d: 'x1,0 (mágico) a até 3 casas e TONTO (40%).', run: async (u, o) => { await golpe(u, o, 1.0, true); if (o.hp > 0) aplicarEst3(o, 'tonto', 1, 40); } },
  c7_comer: { quem: 'tracaG7', cria: true, nm: 'Comer o Feitiço', ac: 3, pm: 0, rec: 2, alc: [1, 3], alvo: 'ini', d: 'x0,7 (mágico) e SELADO (50%): sem magia na vez dele.', run: async (u, o) => { await golpe(u, o, 0.7, true); if (o.hp > 0) aplicarEst3(o, 'selado', 1, 50); } },
  c7_mordida: { quem: 'livroM7', cria: true, nm: 'Mordida de Capa Dura', ac: 3, pm: 0, rec: 0, alc: [1, 1], alvo: 'ini', d: 'x1,15 e FRACO (40%).', run: async (u, o) => { await golpe(u, o, 1.15); if (o.hp > 0) aplicarEst3(o, 'fraco', 1, 40); } },
  c7_fechar: { quem: 'livroM7', cria: true, nm: 'Fechar o Livro', ac: 2, pm: 0, rec: 2, alvo: 'si', d: 'Fecha a capa: GUARDA e CONTRAGOLPE por 2.', run: async u => { u.st.guarda = 1; aplicarEst3(u, 'contra', 2, 100, true); sfx('guard'); } }
});
Object.assign(PAPEL_CRIA3, { tracaG7: 'Mágica: tontura e cala a magia', livroM7: 'Físico: enfraquece e contra-ataca' });
// itens
ITEM3.certidao7 = { nm: 'Certidão Falsa', d: 'Um papel do Cartório com o nome de um inimigo riscado: um inimigo comum fica sem técnicas por 2 vezes (NOME RISCADO).', ap: 2, alvo: 'inimigo', alc: 4 };
ORDEM_IT4.push('certidao7');
{ const _ef7 = efeitoItem4; efeitoItem4 = async function (k, u, o) { if (k === 'certidao7' && o) { if (o.chefe) { falaArena('O chefe rasga a certidão. Nome de chefe não se risca com papel.'); return true; } aplicarEst3(o, 'riscado', 2, 100, true); num(o, 'RISCADO', '#8a8aff'); return true; } return _ef7.apply(this, arguments); }; }
Object.assign(LOJAS4, { cartorio: { nm: 'O Balcão de Certidões', it: [['certidao7', 140], ['tintaF4', 70], ['frasco', 55], ['velaB4', 45], ['plumaA4', 330], ['penaTinta7', 1100, 'Uma pena de escriba que escreve sozinha. +20 MAG, +1 VEL (amuleto). Só uma.']] } });
EQ3.penaTinta7 = { nm: 'Pena do Cartório', slot: 'amuleto', who: ['bau', 'lume', 'rita', 'tiago'], mod: { mag: 20, spd: 1 }, fx: [], d: 'Uma pena que escreve sozinha. +20 MAG, +1 VEL.' };
// ---------- o RAFA (aliado): a dobra ----------
function rafaSpr7(t, s) { const L = IA3.am_rafa_arena; if (L && L.length) return escAm4('rafa', 'arena', L[Math.floor(t / 30) % 2]); return fimH13(humano13('rafa_t').s[0]); }
function rafaUnid7() { const bau = (G.grupo3 || []).find(m => m.id === 'bau'), lv = (bau && bau.lv) || 100;
  return novaUnidade({ id: 'rafa4', nome: 'Rafa', lv, mhp: 10800 + (lv - 100) * 100, mmp: 100, atkF: 215 + (lv - 100) * 2, atkM: 90, defF: 90, defM: 90, vel: 18, ten: 40, des: 24, dom: 0, ps: 5, spr: rafaSpr7 }, 'p', 0, 0); }
ARMA3.rafa4 = { nm: 'Canivete', min: 1, max: 1, forma: 'unico', pow: 1.05 }; PASSOS3.rafa4 = 5;
TEC3.rafaDobra7 = { quem: 'rafa4', nm: 'Dobra', ac: 3, pm: 0, rec: 1, alvo: 'ini', alc: [1, 6], d: 'Dobra o ar e aparece colado no alvo: x1,1 e MARCADO por 2.',
  run: async (u, o) => { const [x, y] = livrePerto3(o.x - 1, o.y); u.x = x; u.y = y; poeira3(cxu(u), cyu(u), 12, '#c8c8d8', { v: 1 }); sfx('rune'); await golpe(u, o, 1.1); if (o.hp > 0) aplicarEst3(o, 'marcado', 2, 100, true); } };
TEC3.rafaBolso7 = { quem: 'rafa4', nm: 'Bolso Fundo', ac: 2, pm: 0, rec: 2, alvo: 'ini', alc: [1, 1], d: 'Mete a mão no bolso dele: x0,7, FRACO (60%) e o grupo ganha +10 de TENSÃO.', run: async (u, o) => { await golpe(u, o, 0.7); if (o.hp > 0) aplicarEst3(o, 'fraco', 1, 60); AR.tensao = Math.min(100, (AR.tensao || 0) + 10); falaArena('Rafa: "Achei. Não sei o que é, mas achei."'); } };
TEC3.rafaCapa7 = { quem: 'rafa4', nm: 'Capa Cinza', ac: 2, pm: 0, rec: 2, alvo: 'ali', alc: [0, 3], d: 'Joga a capa num aliado: PASSO LIGEIRO e VELA.', run: async (u, o) => { aplicarEst3(o, 'esquiva', 1, 100, true); aplicarEst3(o, 'vela', 1, 100, true); sfx('guard'); } };
{ const _td7r = tecsDe3; tecsDe3 = function (u) { if (u && u.id === 'rafa4') return (u.st && u.st.riscado) ? [] : ['rafaDobra7', 'rafaBolso7', 'rafaCapa7']; return _td7r.apply(this, arguments); }; }
{ const _nr7 = novaRodada; novaRodada = function () {
  try { if (AR && AR.rodada === 0 && PALLY4 && PALLY4.includes('rafa')) { const mid = Math.floor(ROWS / 2), u = rafaUnid7(), [x, y] = livrePerto3(2, mid + 2); u.x = x; u.y = y; AR.u.push(u); PALLY4 = PALLY4.filter(q => q !== 'rafa'); } } catch (e) { console.error(e); }
  return _nr7.apply(this, arguments); }; }
// o Tinteiro na luta contra o Sul: risca o nome do Sul de 3 em 3 rodadas
{ const _a7 = arena3; arena3 = function (cfg) { const p = _a7.apply(this, arguments); if (AR && cfg && cfg.tinteiro7) AR.tinteiro7 = true; return p; }; }
{ const _nr7t = novaRodada; novaRodada = function () { const r = _nr7t.apply(this, arguments);
  try { if (AR && AR.tinteiro7 && AR.rodada > 0 && AR.rodada % 3 === 1) { const S = AR.u.find(u => u.id === 'sulParado7' && u.hp > 0); if (S) { aplicarEst3(S, 'riscado', 2, 100, true); num(S, 'RISCADO', '#8a8aff'); falaArena('O Tinteiro escreve o nome do Sul no ar e RISCA: sem técnicas por 2 vezes.'); } } } catch (e) { }
  return r; }; }
// ---------- ME EMPRESTA VINTE (técnica dupla: o baú e o Rafa) ----------
TEC3.vinte7 = { quem: 'bau', humanoTb: true, nm: 'Me Empresta Vinte (com o Rafa)', ac: 4, pm: 25, rec: 99, alvo: 'si', get lv() { return G.flags.vinte7 ? 0 : 9999; },
  d: 'O ponto do 31, toda manhã. O Rafa "pega emprestado": todo inimigo PERDE o golpe preparado e fica FRACO por 2; o grupo ganha GRITO por 2 e +20 de TENSÃO. 1 vez por luta.',
  run: async u => { cutIn10('Me empresta vinte?', 'Toda manhã, seis e quarenta', f => escAm4('rafa', 'arena', iaq('am_rafa_arena', 0))); await wait(30); let n = 0;
    for (const o of AR.u.filter(o => o.lado === 'e' && o.hp > 0)) { if (o.prep) { o.prep = null; AR.avisos = (AR.avisos || []).filter(a => a.e !== o); n++; num(o, 'EMPRESTADO', '#ffd060'); } aplicarEst3(o, 'fraco', 2, 100, true); }
    for (const o of AR.u.filter(o => o.lado === 'p' && o.hp > 0)) aplicarEst3(o, 'grito', 2, 100, true); AR.tensao = Math.min(100, (AR.tensao || 0) + 20); sfx('item'); falaArena(n ? 'O Rafa pegou ' + n + ' golpe(s) emprestado(s). Não vai devolver.' : 'O Rafa pegou emprestado o que tinha.'); } };
// ---------- o NINAR (furtividade) ----------
const SONO7 = {}, POS7 = {};
{ const _na7 = npcAnda12; npcAnda12 = function (n, todos) { if (n && n.luta && CID12.d) POS7[n.id] = { px: n.px, py: n.py, m: CID12.d.nm };
  if (n && n.luta && SONO7[n.id] && performance.now() < SONO7[n.id]) { n.mov = false; n._caca = false; return; } return _na7.apply(this, arguments); }; }
{ const _dp7 = depois12; depois12 = function (cx, cy, t, npcs) { _dp7.apply(this, arguments); const ag = performance.now();
  for (const n of npcs || []) if (n.luta && SONO7[n.id] && ag < SONO7[n.id]) { const sx = Math.round(n.px - cx), sy = Math.round(n.py - cy), f = Math.floor(t / 20) % 3; bx.fillStyle = '#c8d8ff'; for (let i = 0; i <= f; i++) { const x = sx + 4 + i * 5, y = sy - 44 - i * 6; bx.fillRect(x, y, 4, 1); bx.fillRect(x + 2, y + 1, 1, 1); bx.fillRect(x + 1, y + 2, 1, 1); bx.fillRect(x, y + 3, 4, 1); } } }; }
async function ninar7() {
  const P = CID12.P, d = CID12.d; if (!P || !d) return; const temCaixa = !!G.flags.caixa45, ag = performance.now(); let n = 0;
  for (const [id, p] of Object.entries(POS7)) if (p.m === d.nm && Math.hypot(p.px - P.x, p.py - P.y) / 16 <= 6 && !G.flags['venc4_' + id]) { SONO7[id] = ag + 30000; CALMA4[id] = ag + 30000; n++; }
  sfx('rune'); await say(temCaixa ? '* A Caixa de Música abre a tampinha dentro de você e toca a Cantiga de Ninar, baixinho, só para quem está perto.' : '* O Beto canta baixinho a música do mar. Quem está perto boceja.', 'n');
  await say(n ? '[' + n + ' patrulha(s) dormindo por 30 segundos. — Passa. Na ponta dos pés. Eu sei que você não tem pé de noite. Passa assim mesmo.]' : '[Ninguém perto o bastante (6 casas). — Chega mais perto, sem ser visto.]', 'sis'); }
// ---------- falas e lugares ----------
Object.assign(FALA12, { escriba7: () => ['* Um escriba não levanta os olhos: "Nome? Não? Então não existe. Próximo."', '* "O Cartório não mente, Majestade. O Cartório CORRIGE."', '* Uma escriba copia um tratado com a mão esquerda e falsifica outro com a direita.'] });
{ const _or8 = opsRegiao4; opsRegiao4 = function (grupo) { const L = _or8.apply(this, arguments);
  for (const [k, l] of [['balcao7', 'O balcão de empréstimo'], ['portaCart7', 'A porta do Cartório'], ['portaEsc7', 'A porta da Escrivaninha'], ['portaNomes7', 'A porta da Sala dos Nomes'], ['cartorio7', 'O Escrivão-Chefe'], ['certidoes7', 'O Balcão de Certidões'], ['nomes7', 'A gaveta do fundo'], ['tinteiro7', 'O Tinteiro'], ['voltaArq7', 'Auren, parada'], ['rafa7', 'O Rafa']]) L.push({ k, label: l, d: '' });
  if (grupo === 'arquivo7' && c7() >= 1) L.push({ k: 'ninar7', label: G.flags.caixa45 ? 'Ninar (a Caixa)' : 'Ninar (o Beto canta)', d: 'Faz dormir por 30 s toda patrulha a até 6 casas.', menu: true });
  return L; }; }
for (const i of [1, 2, 3]) FN12['ficha7_' + i] = async () => { const F = G.flags, P = CID12.P, k = 'ficha7_' + Math.round(P.x / 16) + '_' + Math.round((P.y - 8) / 16); const pos = [[5, 4], [50, 15], [22, 33]][i - 1], kk = 'ficha7_' + pos[0] + '_' + pos[1];
  if (F[kk]) return say('* Só poeira onde a ficha estava.'); F[kk] = 1; F.fichas7 = (F.fichas7 || 0) + 1; sfx('item');
  await say('* Uma ficha de leitor do Grande Arquivo, com o carimbo do Cartório: ' + ['"LEITOR AUTORIZADO — PRIMEIRA SEÇÃO"', '"LEITOR AUTORIZADO — SEGUNDA SEÇÃO"', '"LEITOR AUTORIZADO — TERCEIRA SEÇÃO"'][i - 1] + '.'); await say('[Fichas: ' + F.fichas7 + ' de 3. A porta do Cartório pede as três.]', 'sis'); };
FN12.tesouro_ab1 = async () => tesouro4(52, 4, { certidao7: 2, frasco: 1 }, 600, 'Um baú de arquivo com etiqueta "DOCUMENTOS PERIGOSOS": duas Certidões Falsas e um frasco.');
FN12.tesouro_ad1 = async () => tesouro4(44, 4, { plumaA4: 1, tintaF4: 1 }, 900, 'Uma gaveta trancada da Sala dos Nomes: uma Pena de Âmbar, uma Tinta Forte e o pagamento de um nome que nunca foi buscado.');
FN12.tesouro_po1 = async () => tesouro4(4, 30, { gole4: 3, orvalho5: 1 }, 500, 'Um cofre afogado nos Porões: três goles e uma poção de orvalho, secos por milagre.');
FN12.tesouro_po2 = async () => tesouro4(44, 4, { bombaP4: 2, velaB4: 2 }, 800, 'Um baú de contrabando de Corvalha, com o selo do Cartório: bombas e velas.');
{ const _ur8 = usarRegiao4; usarRegiao4 = async function (k) {
  const F = G.flags;
  switch (k) {
    case 'ninar7': await ninar7(); return true;
    case 'arquivo6': if (c7() >= 1 && CID12.ult[REINO4.grupo] === 'aurenP') { if (c7() === 1 && !F.arqIntro7) return arquivoIntro7(); await fadeOut(10); irPara4('arquivoA', 22, 26); return true; } break;
    case 'voltaArq7': await fadeOut(10); irPara4('aurenP', 10, 34); return true;
    case 'balcao7': await say('* O balcão de empréstimo. Um livro de registro aberto: o último empréstimo é de quarenta anos atrás. "Profecia (completa). Devolvido: NUNCA. Assinado: um borrão de tinta."'); return true;
    case 'portaCart7': if (c7() >= 2 || (F.fichas7 || 0) >= 3) { if (c7() === 1) { F.c7m4 = 2; salvar3(); await cartorioIntro7(); } await fadeOut(10); irPara4('arquivoC', 20, 24); return true; } await say('* Uma porta de carvalho com três fendas de ficha. Ela não abre. [Fichas de leitor: ' + (F.fichas7 || 0) + ' de 3.]'); return true;
    case 'portaNomes7': if (c7() >= 3) { await fadeOut(10); irPara4('arquivoD', 3, 16); return true; } await say('* "A Sala dos Nomes é só para quem o Escrivão-Chefe manda." Dois escribas cruzam as penas na sua frente.'); return true;
    case 'portaEsc7': if (c7() >= 4) { await fadeOut(10); irPara4('arquivoE', 17, 19); return true; } await say('* A porta da Escrivaninha. Atrás dela, uma pena arranha papel sem parar. "Ninguém sem nome entra."'); return true;
    case 'cartorio7': if (c7() === 2) return escrivaoChefe7(); await say(pick4(FALA12.escriba7())); return true;
    case 'certidoes7': await lojaReino4('cartorio'); return true;
    case 'nomes7': if (c7() === 3) return salaNomes7(); await say('* A gaveta do fundo, vazia. Você levou o que era seu.'); return true;
    case 'tinteiro7': if (c7() === 4) return tinteiro7(); await say('* A Escrivaninha, vazia. Uma pena escreve sozinha, devagar, uma palavra que você não consegue ler.'); return true;
    case 'rafa7': if (c7() === 0) return rafaVolta7(); await say('* O Rafa conta moedas. "Tô devendo menos. Um pouco menos."'); return true;
  }
  return _ur8.apply(this, arguments); }; }
// o Rafa aparece no Campo (depois do Cap. 6)
COND4.rafa7 = () => (G.flags.c6m4 || 0) >= 5 && c7() === 0;
// a Estação / a Dobra do Rafa: Auren parada
{ const _vg7 = viagem4; viagem4 = async function () { if (c7() < 1) return _vg7.apply(this, arguments);
  const q = await choose('* A Estação. O Rafa encosta na parede, girando uma moeda: "Ou eu te dobro até Auren. Mais rápido. Menos poético."', ['Ir a Auren (a Dobra do Rafa)', 'Ver os outros destinos'], 'n', 1);
  if (q === 0) { await fadeOut(10); irPara4('aurenP', 10, 34); return true; } return _vg7.apply(this, arguments); }; }
EVT4.push(async () => { for (const m of ['arquivoA', 'arquivoC', 'poroes7']) if (typeof VAO_ORDEM4 !== 'undefined' && c7() >= 2 && !VAO_ORDEM4.includes(m)) VAO_ORDEM4.push(m); });

// ---------- a história ----------
{ const _h4c7 = histT4_4; histT4_4 = function () {
  const F = G.flags, s = c7();
  if ((F.c6m4 || 0) < 5) return _h4c7();
  if (s === 0) return { nm: 'A dívida do Rafa', d: 'Alguém de capa cinza espera no Campo dos Refugiados.', onde: 'O Campo dos Refugiados (saída leste da Capital)', ks: ['rafa7', 'campo6'], run: async () => (ULTK5 === 'rafa7' ? rafaVolta7() : (await fadeOut(10), irPara4('campoR', 2, 17))) };
  if (s === 1) return { nm: 'O Grande Arquivo', d: 'Debaixo de Auren parada. As patrulhas são Prendidos: use o NINAR (no bolso) para passar. A porta do Cartório pede 3 fichas de leitor (' + (F.fichas7 || 0) + '/3).', onde: ehArq7() ? 'A porta do Cartório (Estantes Infinitas, norte)' : 'O Grande Arquivo (Auren parada) — a Estação/Dobra do Rafa', ks: ['viagem', 'arquivo6', 'portaCart7'], run: async () => (ULTK5 === 'viagem' ? viagem4() : ULTK5 === 'arquivo6' ? usarRegiao4('arquivo6') : usarRegiao4('portaCart7')) };
  if (s === 2) return { nm: 'O Cartório Sem Nome', d: 'O Escrivão-Chefe decide quem vê o Tinteiro.', onde: 'O Cartório (o balcão do meio)', ks: ['cartorio7'], run: escrivaoChefe7 };
  if (s === 3) return { nm: 'A Sala dos Nomes', d: 'Ache a sua ficha. E a do Brann.', onde: 'A Sala dos Nomes (porta leste do Cartório) — a gaveta do fundo', ks: ['portaNomes7', 'nomes7'], run: async () => (ULTK5 === 'nomes7' ? salaNomes7() : usarRegiao4('portaNomes7')) };
  if (s === 4) return { nm: 'O Tinteiro', d: 'Com o seu nome de volta no Livro, a Escrivaninha abre.', onde: 'A Escrivaninha do Tinteiro (porta norte do Cartório)', ks: ['portaEsc7', 'tinteiro7'], run: async () => (ULTK5 === 'tinteiro7' ? tinteiro7() : usarRegiao4('portaEsc7')) };
  return null; }; }
async function rafaVolta7() {
  const F = G.flags; G.humano3 = fase3() !== 'noite' && fase3() !== 'madrugada';
  cena3(t => bgCampo6(t, 'tarde'), so7([atorEu(110, 186), atorLume3(80, 186), atCaio4(46, 188), atRafa6(196, 188)])); await fadeIn(14);
  await say('* Atrás das tendas, sentado num caixote, girando uma moeda nos dedos: o Rafa. A capa cinza rasgada na barra, como quem passou por uma porta estreita demais.', 'n');
  await say('Oi. — Antes de alguém me bater: eu voltei. Eu sei que eu sumi. Eu sempre sumo. Dessa vez eu voltei.', 'rafa');
  await say('Você dobrou sozinho. No Salão. Antes de todo mundo. — O Dobrador disse que não te ensinou isso.', 'lume');
  await say('Ele não ensinou. — Alguém ensinou. E é sobre isso que eu preciso falar. Mas não aqui. Não ainda.', 'rafa');
  await say('Debaixo de Auren tem o Grande Arquivo. Lá tá o que arrancaram da profecia. E tá o nome do Brann: Ermo não leva a pessoa, leva o NOME. Sem nome, o Brann nunca acorda.', 'rafa');
  await say('Eu sei entrar. Eu sei dobrar até lá. — Eu só preciso que você confie em mim mais uma vez. A última. Eu juro.', 'rafa');
  const r = await choose('* O Rafa para a moeda na palma da mão, esperando.', ['"Leva a gente."', '"Primeiro me conta o que você deve, Rafa."', '"Se você sumir de novo, eu te mordo."'], 'me', 0);
  F.confia7 = r;
  await say(['...Valeu. — Valeu de verdade. Eu não mereço.', 'Lá dentro. Eu conto lá dentro, na frente de quem eu devo. — Eu prometo. Promessa de quem perdeu o 31.', 'Justo. Muito justo. — Pode morder. Eu deixo marcar.'][r], 'rafa');
  await say('[A DOBRA DO RAFA: na Estação, ele te leva direto a Auren parada. — E o RAFA luta com vocês no Arquivo: DOBRA, BOLSO FUNDO, CAPA CINZA.]', 'sis');
  F.c7m4 = 1; salvar3(); await fadeOut(12); irPara4('aurenP', 10, 34);
}
async function arquivoIntro7() {
  const F = G.flags; F.arqIntro7 = true; G.humano3 = false;
  cena3(t => bgArquivo7(t), so7([atorEu(110, 188), atorLume3(80, 188), atRafa6(150, 188)])); await fadeIn(14);
  await say('* O Grande Arquivo: um salão de leitura do tamanho de uma catedral, estantes até o teto, escadas que somem no escuro. E entre as mesas, devagar, as leitoras paradas: bibliotecárias Prendidas, andando de olhos abertos, procurando barulho.', 'n');
  await say('Elas ouvem tudo. Uma página virada e vem todo mundo. — A gente passa calado ou não passa.', 'rafa');
  await say(G.flags.caixa45 ? '* Dentro de você, a Caixa de Música gira a chavinha sozinha. Ela entendeu antes de todo mundo.' : '* O Beto, atrás de vocês, pigarreia baixinho. "Eu sei cantar pra dormir. Eu cantava pra Irmã."', 'n');
  await say('[NINAR (no bolso): faz DORMIR por 30 s toda patrulha a até 6 casas — elas não te veem nem te pegam. Passa por elas. Ou luta, se quiser: elas são Prendidas (SOPRAR ajuda).]', 'sis');
  await say('[A porta do Cartório fica nas Estantes Infinitas, ao norte. Ela pede três FICHAS DE LEITOR, caídas pelas estantes.]', 'sis');
  salvar3(); await fadeOut(10); irPara4('arquivoA', 22, 26);
}
async function cartorioIntro7() {
  G.humano3 = false; cena3(t => bgArquivo7(t, 0.35), so7([atorEu(110, 188), atorLume3(80, 188), atRafa6(150, 188), atHum5('escriba', 200, 188)])); await fadeIn(12);
  await say('* Atrás da porta, gente viva. Dezenas de escribas de capuz, em carteiras enfileiradas, copiando, raspando, carimbando. Ninguém aqui está parado. Ninguém aqui levanta os olhos.', 'n');
  await say('[O CARTÓRIO SEM NOME. — Eles trabalham em Auren parada como se nada tivesse acontecido. Ou como se tudo tivesse acontecido exatamente como eles escreveram.]', 'sis');
  await fadeOut(10);
}
async function escrivaoChefe7() {
  const F = G.flags; cena3(t => bgArquivo7(t, 0.35), so7([atorEu(100, 188), atorLume3(70, 188), atRafa6(130, 188), atHum5('escriba', 200, 188)])); await fadeIn(12);
  await say('Visitantes. Sem marcação. Sem nome no Livro. — Que interessante. Os vivos costumam ter nome.', 'escriba7');
  await say('O Tinteiro recebe quem está no Livro dos Nomes. O senhor... deixe-me ver.', 'escriba7');
  await say('* Ele folheia um livro do tamanho de uma porta. Para numa página. Passa o dedo sujo de tinta.', 'n');
  await say('Aqui. O senhor está riscado. Há um ano e pouco. Causa: "acidente de ônibus, em outro lugar". — Quem morre, sai do Livro. Regra antiga.', 'escriba7');
  await say('Se o senhor quer o seu nome de volta, vá buscar a sua ficha na Sala dos Nomes e traga aqui. A gente reescreve. É o que a gente faz. — E já que vai lá... o Livro diz que um nome foi riscado ontem com tinta fresca. Um nome grande. Escamoso.', 'escriba7');
  await say('[O BRANN. — Ermo riscou o nome dele aqui. É assim que ele prende alguém de vez.]', 'sis');
  F.c7m4 = 3; salvar3(); await fadeOut(10);
}
async function salaNomes7() {
  const F = G.flags, nm = nomeTerra4(); G.humano3 = false;
  cena3(t => bgArquivo7(t, 0.25), so7([atorEu(100, 188), atorLume3(70, 188), atRafa6(130, 188)])); await fadeIn(12);
  await say('* A gaveta do fundo da Sala dos Nomes abre sozinha quando você chega perto. Como se estivesse esperando.', 'n');
  await say('* Dentro, duas fichas. A primeira, amarelada, com letra caprichada de cartório: "' + nm + '. Nascido em Campina Grande. Falecido." — E por cima, um risco de tinta, reto, frio.', 'n');
  await say('* A Lume pega a ficha da sua mão sem pedir. Lê. Lê de novo. Ela nunca tinha lido o seu nome de antes escrito em lugar nenhum.', 'n');
  await say('...É bonito. — O seu nome. Eu não sabia que ele era tão bonito escrito.', 'lume');
  await say('* A segunda ficha é nova, a tinta ainda brilhando: "BRANN ESCAMA-DE-CHUMBO. Pilar. O mais antigo." — Riscado. Ontem.', 'n');
  await say('* E então as gavetas em volta começam a abrir, uma por uma, como bocas. E do fundo da sala vem andando uma senhora alta de óculos, de cabelo preso em coque, de olhos abertos e sem fôlego, com um carimbo do tamanho de um martelo na mão.', 'n');
  await say('[A ARQUIVISTA. — Ela cuidou deste lugar a vida inteira, e agora cuida para Ermo. Ela não vai deixar sair ficha nenhuma. Faz ela CANSAR.]', 'sis');
  await fadeOut(10);
  await lutaVila3({ inimigos: ['arquivistaP7', 'bibliotecarioP', 'bibliotecarioP'], seed: 7200, bioma: 'pedreira', ally4: ['rafa'], obrigatoria: true, tensao: 30, hora: 600, rende: { arquivistaP7: 0.4 }, bgPerda: t => bgArquivo7(t) });
  cena3(t => bgArquivo7(t, 0.3), so7([atorEu(100, 188), atorLume3(70, 188), atRafa6(130, 188)])); await fadeIn(12);
  await say('* A Arquivista para no meio da sala, de carimbo levantado. Você sopra. Ela respira, tosse, olha em volta, e a primeira coisa que faz é arrumar os óculos.', 'n');
  await say('...Quem bagunçou as minhas gavetas? — Quem são vocês? Isso é horário de visita?', 'aurelia7');
  await say('* Ela olha as duas fichas na sua mão, olha você, e entende antes de você explicar.', 'n');
  await say('Levem. Levem ao Cartório. — E digam ao Tinteiro que a Dona Aurélia mandou ele devolver o que não é dele. Ele me conhece. Fui eu que ensinei ele a escrever direito.', 'aurelia7');
  F.c7m4 = 4; salvar3(); await fadeOut(10);
  cena3(t => bgArquivo7(t, 0.35), so7([atorEu(100, 188), atorLume3(70, 188), atHum5('escriba', 200, 188)])); await fadeIn(10);
  await say('* No Cartório, o Escrivão-Chefe pega a sua ficha, raspa o risco com uma lâmina fina e escreve por cima, devagar: "' + nm + '. Vivo. De outro jeito."', 'n');
  await say('Pronto. O senhor existe. — Pode subir. O Tinteiro está esperando. Ele sempre sabe quem vai chegar. Ele escreve antes.', 'escriba7');
  await say('[O seu nome está no Livro de novo. — "Vivo. De outro jeito." Eu vou copiar isso pra todo lugar.]', 'sis');
  await fadeOut(10);
}
async function tinteiro7() {
  const F = G.flags; G.humano3 = false;
  const roda = () => so7([atorEu(90, 190), atorLume3(60, 190), atRafa6(124, 190), { x: 196, y: 184, img: t => tinteiroAnim7(t) }]);
  cena3(t => bgEscrivaninha7(t), roda()); await fadeIn(16);
  await say('* Atrás da escrivaninha, entre pilhas de papel até o teto, alguém escreve sem parar. Uma figura alta de tinta viva, de túnica de pergaminho. No lugar da cabeça, um tinteiro de vidro com um olho de tinta boiando dentro. A pena cravada no alto balança enquanto ele pensa.', 'n');
  await say('O baú. Com nome. — Eu escrevi que você chegaria hoje às quatro. São quatro e um. Vou corrigir.', 'tinteiro7');
  await say('Eu sou o Tinteiro. Guardado do Nome. Livre há trezentos anos. — Eu não me deixo guardar. Quem guarda o nome de todo mundo não pode ter dono.', 'tinteiro7');
  await say('A profecia tem seis linhas, não quatro. A gente de antes da Coroa arrancou as duas últimas e me deu para guardar. Para que ninguém procurasse o que elas descrevem. — Elas descrevem você.', 'tinteiro7');
  await say('Eu vendo. Tudo no Cartório tem preço. O preço dessas duas linhas não é cobre, Majestade. É política.', 'tinteiro7');
  const r = await escolhaD20('* O preço do Tinteiro.', [
    { curto: 'Reconhecer o Cartório', txt: '"O Cartório Sem Nome vira o cartório oficial do reino. Os registros do baú passam pela pena de vocês." (O tesouro ganha com as taxas; a ordem e a confiança caem: o reino agora tem uma história que alguém pode reescrever.)' },
    { curto: 'O tratado de Corvalha', txt: '"Eu assino o tratado de Corvalha que você guarda na gaveta: dez anos de porto livre para eles no Porto do Rio." (Os Pilares e a fama caem; Corvalha fica devendo. O Tinteiro é aliado de Corvalha.)' }], 'n');
  if (r.i === 0) { F.preco7 = 'cartorio'; aplicaPol4({ tes: 5, ord: -3, pil: -1 }); await say('Excelente. — A partir de hoje, o que o reino lembra passa pela minha mesa. Não se preocupe. Eu tenho boa letra.', 'tinteiro7'); }
  else { F.preco7 = 'corvalha'; aplicaPol4({ pil: -4, fama: -2, tes: 3 }); await say('* Você assina. A sua assinatura de baú é um círculo torto com dois riscos. O Tinteiro sopra a tinta para secar, satisfeito.', 'n'); await say('Corvalha agradece. Corvalha sempre agradece por escrito.', 'tinteiro7'); }
  await say('As linhas, então. — A quinta diz—', 'tinteiro7');
  sfx('crit'); shake(8);
  cena3(t => { bgEscrivaninha7(t); bx.fillStyle = 'rgba(255,220,170,0.2)'; bx.fillRect(0, 0, W, H); }, so7([atorEu(90, 190), atorLume3(60, 190), atRafa6(124, 190), { x: 176, y: 184, img: t => tinteiroAnim7(t) }, { x: 226, y: 182, img: t => escH5(sulArt6(Math.floor(t / 26)), 78) }]));
  await say('* O ar fica quente. Não quente de fogo: quente de meio-dia parado, de asfalto em janeiro. As folhas de papel param no meio da queda. Do fundo da sala entra uma mulher de areia quente, de boca aberta, cantando uma nota que não sobe.', 'n');
  await say('[O SUL PARADO. — O que levou o Espelho. Ermo mandou buscar o Tinteiro também. O NOME.]', 'sis');
  await say('Que falta de educação. Entrar sem marcar. — Baú, eu não me deixo guardar. Mas eu me deixo AJUDAR. Eu risco o nome dela de três em três. Você bate.', 'tinteiro7');
  await say('[A cada 3 rodadas, o Tinteiro RISCA o nome do Sul: sem técnicas por 2 vezes. É a janela de vocês.]', 'sis');
  await fadeOut(10);
  await lutaVila3({ inimigos: ['sulParado7', 'escrivao7', 'carimbo7'], seed: 7300, bioma: 'pedreira', ally4: ['rafa'], tinteiro7: true, obrigatoria: true, tensao: 40, hora: 600, bgPerda: t => bgEscrivaninha7(t) });
  cena3(t => bgEscrivaninha7(t), roda()); await fadeIn(14);
  await say('* O Sul Parado se desfaz em areia quente que, pela primeira vez, SOBE. Sobe como fumaça de chaleira, e some pelas frestas do teto. As folhas de papel caem de novo.', 'n');
  await say('Agora sim. — As duas linhas. Pagas e entregues. Eu odeio dívida.', 'tinteiro7');
  await cartao3(['...e só uma boca que não engole', 'guarda o último fôlego sem o prender.'], { n: 240 });
  await say('[...Uma boca que não engole. — Um baú. Um baú que guarda e não come. — É você. Sempre foi você. Eles arrancaram as linhas pra Ermo não procurar um recipiente. E Ermo achou mesmo assim.]', 'sis');
  await say('* E o Rafa dá um passo à frente. Tira a capa. Fica só de camisa, do jeito que ficava no ponto do 31 em dia de calor.', 'n');
  await say('Agora eu conto. — Eu fiz um trato com Ermo. Não antes do trem. DEPOIS. Eu acordei aqui sozinho, num beco, com fome, e um homem de branco me ofereceu comida, uma capa e um emprego. Era só achar você.', 'rafa');
  await say('Ele precisava de gente que te reconhecesse. Que soubesse que aquele baú com dente era o cara do 31. — O trem foi a isca. Eu não fiz o trem cair. Mas fui eu que mandei a mensagem no grupo. "Bora na festa da cidade dele."', 'rafa');
  await say('* Ninguém fala. A Lume não solta a sua alça. O Tinteiro para de escrever, pela primeira vez.', 'n');
  await say('Eu passei um ano te vigiando pra ele. E um ano criando coragem pra não entregar. — Eu não entreguei. Eu fiquei. Eu vi você virar rei. Eu vi você chorar no velório de um dragão. — Eu não consigo mais.', 'rafa');
  const q = await choose('* O Rafa olha para você. Esperando a mordida.', ['"Você me deve vinte. E três anos de passagem. E isso."', '"Você ficou. É o que conta."', 'Não dizer nada. Abrir a tampa e deixar ele encostar.'], 'me', 1);
  F.perdao7 = q;
  await say(['...Eu pago. Em parcelas. Muitas parcelas. A vida inteira, se precisar.', '* O Rafa ri e chora ao mesmo tempo, que é o jeito dele de chorar.', '* O Rafa encosta a testa na sua tampa, como a Lume faz. Fica ali um tempo. "Desculpa, tampinha." É a primeira vez que ele pede desculpa por alguma coisa.'][q], q === 0 ? 'rafa' : 'n');
  await say('Então paga começando agora. — Tinteiro. Me empresta a pena.', 'rafa');
  await say('* O Rafa pega a ficha do Brann. O Tinteiro, sem que ninguém peça, raspa o risco com a unha de pena. E o Rafa escreve por cima, com a letra mais feia do Cartório: "BRANN. O mais antigo. Volta."', 'n');
  await say('Vai voltar devagar. Nome demora a pegar. — Mas pegou. Eu vi a tinta entrar no papel. — Interessante. Um devedor pagando dívida dos outros. Eu vou escrever isso.', 'tinteiro7');
  F.nomeBrann7 = true; F.vinte7 = true; sfx('item');
  await say('[O NOME DO BRANN, de volta. — E uma lembrança acordou: o ponto do 31. TÉCNICA DUPLA NOVA: ME EMPRESTA VINTE (o baú e o Rafa, 1 vez por luta).]', 'sis');
  await fadeOut(14);
  // o que fazer com Auren
  cena3(t => bgAurenParada6(t), so7([atorEu(110, 188), atorLume3(80, 188), atRafa6(150, 188), atDob8(200, 188)])); await fadeIn(14);
  await say('* De volta à superfície, na Auren parada, o Dobrador espera na praça, alto e sem rosto, no meio de uma cidade que prende o fôlego.', 'n');
  await say('"Auren não tem rei. A Regência está parada. A Coroa não existe mais. — E Corvalha já mandou carta perguntando se a cidade está à venda."', 'n');
  await say('"O baú é o Pilar mais perto. O que o reino faz com Auren?"', 'n');
  const a = await escolhaD20('* O que fazer com Auren parada.', [
    { curto: 'Anexar', txt: '"Auren passa a ser do reino. Quando acordar, acorda como cidade do baú." (O tesouro sobe muito; os Pilares e a fama caem: ninguém gosta de rei que cresce enquanto os outros dormem.)' },
    { curto: 'Proteger', txt: '"Guarda do reino nos portões, ninguém entra, ninguém leva nada. Quando acordar, Auren decide sozinha." (Os Pilares confiam mais; custa caro manter a guarda: o tesouro e a ordem sofrem.)' },
    { curto: 'Devolver', txt: '"Auren é dos de Auren. O Campo escolhe um conselho e o reino só empresta a guarda até eles voltarem." (A fama sobe muito; a ordem cai: conselho de refugiado briga.)' }], 'n');
  F.auren7 = ['anexar', 'proteger', 'devolver'][a.i];
  aplicaPol4([{ tes: 6, pil: -4, fama: -3 }, { pil: 4, tes: -3, ord: -1 }, { fama: 6, ord: -3 }][a.i]);
  await say(['"Anotado. — Eu vou fingir que não me surpreendi."', '"Anotado. Guardar sem prender. — Combina com você."', '"Anotado. — O Campo vai brigar por quem senta onde. É um bom começo para uma cidade."'][a.i], 'n');
  F.c7m4 = 5; salvar3(); await fadeOut(16);
  G.humano3 = false; cena3(t => bgCampo6(t, 'noite'), so7([atorEu(110, 188), atorLume3(80, 186), atRafa6(150, 188), atCaio4(184, 188), atDuda4(206, 190)])); await fadeIn(16);
  await say('* De noite, no Campo, o Rafa conta tudo de novo para o Caio, o Duda e o Beto. O Caio levanta para bater nele. Senta. Levanta. Senta. Dá um abraço que parece briga.', 'n');
  await say('Faltam dois. — O Nando e o Brann. A gente busca os dois.', 'duda');
  await say('* Lá longe, em Auren, numa janela parada, uma vela que não tremia há semanas treme uma vez. E em algum lugar, muito longe, um dragão de escamas de chumbo mexe um dedo, dormindo.', 'n');
  await fadeOut(30);
  V.scene = 'card3'; await cartao3(['Fim do Capítulo 7', '', 'Próximo:', 'A Legião da Tampa'], { n: 220 });
  irPara4('campoR', 24, 22); G.humano3 = true;
}
// ---------- o Tinteiro LIBERTO animado: as letras soltas e a tinta são um EFEITO (a folha nova do usuário veio sem partículas) ----------
const GLIFO7 = { A: ['010', '101', '111', '101', '101'], R: ['110', '101', '110', '101', '101'], S: ['011', '100', '010', '001', '110'], N: ['101', '111', '111', '111', '101'], O: ['010', '101', '101', '101', '010'], M: ['101', '111', '111', '101', '101'], E: ['111', '100', '110', '100', '111'], T: ['111', '010', '010', '010', '010'] };
function tinteiroAnim7(t) {
  const base = tinteiroArt7(Math.floor(t / 26), ''); if (!base || !IA3.ti_l_frente) return base; const q = Math.floor(t / 3) % 96, k = '_anim7' + q; if (base[k]) return base[k];
  const M = 18, c = mk(base.width + M * 2, base.height + M), g = c.getContext('2d'), cx = c.width / 2, cy = M + base.height * 0.42, tt = q * 3;
  g.fillStyle = 'rgba(80,90,200,0.10)'; g.beginPath(); g.ellipse(cx, cy + 6, base.width * 0.55, base.height * 0.45, 0, 0, 7); g.fill();
  g.drawImage(base, M, M);
  const L = 'ARSNOMET'; for (let i = 0; i < 7; i++) { const a = tt / 40 + i * (Math.PI * 2 / 7), r = base.width * 0.55 + 6 + 4 * Math.sin(tt / 30 + i), x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * 0.45 - 10 + Math.sin(tt / 18 + i * 2) * 3;
    const frente = Math.sin(a) > 0, al = 0.45 + 0.45 * Math.abs(Math.sin(tt / 22 + i)); g.fillStyle = frente ? 'rgba(200,200,255,' + al + ')' : 'rgba(110,110,210,' + al * 0.7 + ')';
    const gl = GLIFO7[L[i % L.length]]; for (let yy = 0; yy < 5; yy++) for (let xx = 0; xx < 3; xx++) if (gl[yy][xx] === '1') g.fillRect(Math.round(x) + xx, Math.round(y) + yy, 1, 1); }
  for (let i = 0; i < 3; i++) { const fase = ((tt + i * 32) % 96) / 96, x = i === 1 ? cx : (i === 0 ? M + base.width * 0.18 : M + base.width * 0.82), y = M + base.height * 0.58 + fase * base.height * 0.45;
    g.fillStyle = 'rgba(30,30,80,' + (1 - fase) + ')'; g.fillRect(Math.round(x), Math.round(y), 2, 3); g.fillStyle = 'rgba(140,140,255,' + (1 - fase) * 0.8 + ')'; g.fillRect(Math.round(x), Math.round(y), 1, 1); }
  c._esq = false; return base[k] = c; }
