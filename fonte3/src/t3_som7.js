// ================= EFEITOS SONOROS DAS MAGIAS E TÉCNICAS (pedido do usuário: "pode adicionar efeitos sonoros também").
// Tudo sintetizado no próprio jogo (WebAudio, como o resto): cada sigilo tem o SEU som de impacto, o círculo tem o som
// de carregar, o Eco dispara "tiros" afinados, e os combos, a mordida, o crítico, o desfazer em pixels, o tronco caindo
// e a pedra estilhaçando têm som próprio.
function sfx7(nome, p = 0) {
  if (!AU.ctx || AU.muted) return;
  const t = AU.ctx.currentTime + 0.005, o = AU.sfx, T = (f, d, op) => tone(t + (op && op.dt || 0), f, d, Object.assign({ out: o }, op)), N = (d, op) => noiseHit(t + (op && op.dt || 0), d, Object.assign({ out: o }, op));
  switch (nome) {
    case 'circulo': T(220, 0.5, { wave: 'triangle', vol: 0.05, slide: 660, att: 0.2 }); T(330, 0.5, { wave: 'sine', vol: 0.04, slide: 990, att: 0.25 }); [0, 1, 2, 3].forEach(i => T(1320 + i * 220, 0.08, { wave: 'triangle', vol: 0.03, dt: 0.12 + i * 0.07 })); break;
    case 'disparo': T(1200 + p, 0.09, { wave: 0.125, vol: 0.05, slide: 400 }); N(0.06, { freq: 4000, vol: 0.05 }); break;
    case 'boom': kick(t, o); N(0.6, { freq: 900, vol: 0.32, type: 'lowpass', sweep: 80 }); T(90, 0.4, { wave: 'sawtooth', vol: 0.08, slide: 30 }); N(0.25, { freq: 3000, vol: 0.08, dt: 0.05 }); break;
    case 'gelo': [0, 1, 2, 3, 4].forEach(i => N(0.03, { freq: 6000 + i * 600, vol: 0.09, dt: i * 0.03, type: 'bandpass', q: 6 })); [2093, 2637, 3136].forEach((f, i) => T(f, 0.2, { wave: 'triangle', vol: 0.04, dt: 0.1 + i * 0.05 })); break;
    case 'cipo': N(0.35, { freq: 1200, vol: 0.08, type: 'bandpass', q: 1.5, sweep: 2400 }); [523, 659, 784].forEach((f, i) => T(f, 0.2, { wave: 'sine', vol: 0.05, dt: 0.15 + i * 0.07 })); break;
    case 'trovao': N(0.08, { freq: 5000, vol: 0.25 }); N(0.9, { freq: 400, vol: 0.25, type: 'lowpass', sweep: 60, dt: 0.04 }); T(60, 0.6, { wave: 'sawtooth', vol: 0.05, slide: 35, dt: 0.05 }); break;
    case 'sombra': T(300, 0.5, { wave: 'sawtooth', vol: 0.05, slide: 70 }); N(0.5, { freq: 500, vol: 0.12, type: 'lowpass', sweep: 120 }); break;
    case 'areia': N(0.8, { freq: 2500, vol: 0.12, type: 'bandpass', q: 0.8, sweep: 600 }); break;
    case 'cristal': [1568, 1976, 2349, 3136].forEach((f, i) => T(f, 0.25, { wave: 'triangle', vol: 0.045, dt: i * 0.04 })); N(0.1, { freq: 7000, vol: 0.06, dt: 0.15 }); break;
    case 'canto': [784, 988, 1175, 1568, 1175].forEach((f, i) => T(f, 0.16, { wave: 'sine', vol: 0.06, dt: i * 0.06 })); break;
    case 'ceu': [523, 659, 784, 1046].forEach(f => T(f, 0.9, { wave: 'triangle', vol: 0.035, att: 0.3, rel: 0.4, sus: 1 })); N(0.6, { freq: 8000, vol: 0.04, att: 0.3 }); break;
    case 'vento': N(0.35, { freq: 800, vol: 0.14, type: 'bandpass', q: 2, sweep: 3500 }); T(900, 0.12, { wave: 'sine', vol: 0.03, slide: 2200 }); break;
    case 'vao': T(110, 1.4, { wave: 'sine', vol: 0.12, slide: 30, att: 0.2, sus: 1 }); T(55, 1.4, { wave: 'triangle', vol: 0.1, slide: 25, sus: 1 }); N(1.2, { freq: 3000, vol: 0.06, type: 'bandpass', sweep: 200 }); break;
    case 'tronco': N(0.12, { freq: 1500, vol: 0.18, type: 'bandpass', q: 3 }); T(120, 0.35, { wave: 'triangle', vol: 0.1, slide: 60, dt: 0.1 }); N(0.4, { freq: 300, vol: 0.15, type: 'lowpass', dt: 0.25 }); break;
    case 'pedra': N(0.25, { freq: 1800, vol: 0.2, type: 'bandpass', q: 1.2 }); [0, 1, 2].forEach(i => N(0.05, { freq: 3000 - i * 600, vol: 0.08, dt: 0.06 + i * 0.05 })); break;
    case 'zap': [0, 1, 2, 3, 4, 5].forEach(i => T(800 + Math.random() * 1200, 0.04, { wave: 'square', vol: 0.04, dt: i * 0.035 })); N(0.2, { freq: 5000, vol: 0.08 }); break;
    case 'estilhaco': N(0.2, { freq: 7000, vol: 0.18 }); [2637, 3520, 2093].forEach((f, i) => T(f, 0.15, { wave: 'triangle', vol: 0.05, dt: i * 0.04 })); break;
    case 'vapor': N(0.7, { freq: 4500, vol: 0.12, sweep: 1500 }); break;
    case 'fogareu': N(0.5, { freq: 600, vol: 0.2, type: 'lowpass', sweep: 3000 }); T(150, 0.4, { wave: 'sawtooth', vol: 0.05, slide: 500 }); break;
    case 'mordida': N(0.05, { freq: 1800, vol: 0.2, type: 'bandpass', q: 2 }); T(180, 0.08, { wave: 'square', vol: 0.08, slide: 80, dt: 0.03 }); N(0.08, { freq: 900, vol: 0.2, type: 'lowpass', dt: 0.06 }); break;
    case 'impacto': kick(t, o); N(0.3, { freq: 1200, vol: 0.25, type: 'lowpass', sweep: 200 }); T(1760, 0.3, { wave: 0.125, vol: 0.06 }); T(2637, 0.35, { wave: 0.125, vol: 0.04, dt: 0.05 }); break;
    case 'desfaz': [1046, 880, 784, 659, 523].forEach((f, i) => T(f, 0.1, { wave: 'triangle', vol: 0.04, dt: i * 0.05 })); N(0.5, { freq: 6000, vol: 0.05, sweep: 9000 }); break;
  }
}
// impacto por sigilo
const SOM_EL7 = { brasa: 'boom', polvora: 'boom', geada: 'gelo', seiva: 'cipo', faisca: 'trovao', fuligem: 'sombra', sombra: 'sombra', areia: 'areia', sal: 'cristal', ambar: 'cristal', canto: 'canto', ceu: 'ceu', vento: 'vento', vao: 'vao' };
{ const _fi7 = fxImpacto7; fxImpacto7 = function (u, p, x, y, casas, el) { sfx7(SOM_EL7[el] || 'cristal'); return _fi7.apply(this, arguments); }; }
{ const _fc7 = fxCirculo7; fxCirculo7 = function () { sfx7('circulo'); return _fc7.apply(this, arguments); }; }
{ const _fx7c = fxCombo7; fxCombo7 = function (o, k) { sfx7({ 'ELETROCUTADO': 'zap', 'ESTILHAÇO': 'estilhaco', 'VAPOR': 'vapor', 'ENREGELADO': 'gelo', 'FOGARÉU': 'fogareu', 'SOMBRA NA LUZ': 'ceu' }[k]); return _fx7c.apply(this, arguments); }; }
{ const _qi7 = quadroImpacto7; quadroImpacto7 = function () { sfx7('impacto'); return _qi7.apply(this, arguments); }; }
{ const _dp7 = desfazPixels7; desfazPixels7 = function () { sfx7('desfaz'); return _dp7.apply(this, arguments); }; }
{ const _ep7 = estilhacaPedra7; estilhacaPedra7 = function () { sfx7('pedra'); return _ep7.apply(this, arguments); }; }
{ const _ft7 = fotoArvore7; fotoArvore7 = function () { sfx7('tronco'); return _ft7.apply(this, arguments); }; }
// os tiros do Eco e as lâminas do vento (sons que acompanham cada um)
{ const _sf7 = sfx; sfx = function (nome, p) { if (nome === 'blipTri' && p >= 900 && p < 1600 && MG7.fx.length) return sfx7('disparo', p - 900); if (nome === 'swing' && MG7.fx.length) return sfx7('vento'); return _sf7.apply(this, arguments); }; }
// a mordida do baú
{ const _gs7 = golpe; golpe = async function (a, d, pow, mag = false, longe = false) { if (AR && !AR.auto && a && a.id === 'bau' && !a.humano && !mag && !longe) setTimeout(() => sfx7('mordida'), 120); return _gs7.apply(this, arguments); }; }
