// ================= O 31 SAI DO VÃO (pedido do usuário: "o pessoal que ficava dentro do ônibus na T2 ... saem do Vão com o
// ônibus e vivem na vila em suas casas"; "o ônibus deve ser algo bem especial, um item tecnológico em um mundo medieval") ===
// Bíblia (T2 v107): a GARAGEM do Vão guardava o 31, casa das almas da T1: SEU OZÓRIO (cozinha/refeição), MUSGO (horta),
// OFÉLIA (selos/tintas), MADAME PAVIO (loja; "não sou desses Pavios"), DONA CIDA nº 7 (a gata; fofoca), PROFª NEIDE (aula).
// Herança: her2.base.almas31. Depois do c7Jorge da T2: banco do motorista VAZIO, boné no painel (SEGREDO: nunca explicar).
// AGORA: depois que o vale vira VILA (c5Fim3), o baú abre o Vão no meio do vale e o 31 SAI, de faróis acesos, buzinando.
// Os seis ganham casa na RUA DO 31 (do outro lado do rio) e voltam a fazer o que faziam, agora para o vale inteiro.
// O 31 vira a coisa mais estranha do mundo medieval: uma CASA QUE ANDA, LUZ SEM FOGO, uma VOZ QUE CANTA SOZINHA (o rádio).
//  - ENTRAR NO 31: o rádio (noite do rádio: o vale dança em volta), a BUZINA (o vale inteiro pula), o banco vazio, e
//    VIAJAR: o Tiago (ex-cobrador) aprende a dirigir: expedição em 1 h em vez de 3 (1x por dia; o motor bebe Vão).
//  - SERVIÇOS DIÁRIOS: refeição do Ozório (3 lutas), colheita do Musgo, selo da Ofélia, loja da Madame Pavio, fofoca da
//    Dona Cida (expedição "farta" do dia), aula da Profª Neide (pergunta sobre a viagem; acerto = XP + Inspiração).
// Fica plantado para o CERCO (Cap. 7): a buzina é o alarme; os faróis cegam; o 31 avança.

const ALMAS31 = () => { const b = (G.her2 && G.her2.base) || {}; return (b.almas31 && b.almas31.length) ? b.almas31 : ['ozorio', 'musgo', 'ofelia', 'madamePavio', 'cidaGata', 'neide']; };
const onibusFora3 = () => !!G.flags.onibus5;
const dia5 = () => Math.floor(hora3() / 1440);

// ---------- sprites da T2 no mapa ----------
function sprT2_5(k, esc = 0.5, flutua = false) {
  return (n, t) => {
    const F = IMG.sp[k], S = IMG.spf[k] || {}, lado = n.dir[0] !== 0, costas = !lado && n.dir[1] < 0;
    let c = null;
    if (lado && S.s) { c = S.s[n.anda ? Math.floor(t / 12) % S.s.length : 0]; c._esq = true; }
    else if (costas && S.b) c = S.b[n.anda ? Math.floor(t / 12) % S.b.length : 0];
    else if (F) c = F[Math.floor(t / (n.anda ? 8 : 24)) % F.length];
    if (!c) return null;
    const k2 = 'esc' + esc; c[k2] = c[k2] || (() => { const g = mk(Math.max(1, Math.round(c.width * esc)), Math.max(1, Math.round(c.height * esc))), x = g.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(c, 0, 0, g.width, g.height); g._esq = c._esq; return g; })();
    const r = c[k2]; if (flutua) { const g = A3['flt' + k] || (A3['flt' + k] = mk(r.width, r.height + 4)), x = g.getContext('2d'); x.clearRect(0, 0, g.width, g.height); x.globalAlpha = 0.85; x.drawImage(r, 0, Math.round(2 + Math.sin(t / 20) * 2)); g._esq = r._esq; return g; }
    return r;
  };
}

// ---------- os seis do ônibus ----------
const ROT31 = {
  ozorio: h => h < 5 || h >= 22 ? ['casa', 'casa'] : h < 10 ? ['pastelaria', 'mexer'] : h < 14 ? ['pastelaria', 'vender'] : h < 17 ? ['mesa', 'servir'] : radio5() ? ['onibusR', 'sentado'] : ['fogo', 'sentado'],
  neide: h => h < 6 || h >= 21 ? ['casa', 'casa'] : h < 7.5 ? ['portas', 'sentado'] : h < 11.5 ? ['escola', 'aula'] : h < 17 ? ['banco', 'ler'] : radio5() ? ['onibusR', 'sentado'] : ['fogo', 'sentado'],
  musgo: h => h >= 6 && h < 18 ? [h < 12 ? 'horta' : 'estufa', 'colher'] : ['estufa', 'dormir'],
  ofelia: h => h >= 9 && h < 17 ? ['cartorio', 'escrever'] : h >= 17 && h < 23 ? ['onibusR', 'sentado'] : ['casa', 'casa'],
  madamePavio: h => h < 7 || h >= 22.5 ? ['casa', 'casa'] : h < 18 ? ['loja', 'vender'] : radio5() ? ['onibusR', 'sentado'] : ['fogo', 'sentado'],
  cidaGata: h => h >= 10 && h < 16 ? ['telhado', 'dormir'] : h >= 16 && h < 20 ? ['banca', 'sentado'] : ['qualquer', 'correr']
};
const DEF31 = {
  ozorio: { k: 'ozorio', nome: 'Seu Ozório', papel: 'cozinheiro do 31', casa: 6, voz: 260, spr: sprT2_5('ozorio') },
  neide: { k: 'neide', nome: 'Profª Neide', papel: 'professora', casa: 7, voz: 660, spr: sprT2_5('neide') },
  madamePavio: { k: 'madamePavio', nome: 'Madame Pavio', papel: 'lojista', casa: 8, voz: 700, spr: sprT2_5('pavio') },
  ofelia: { k: 'ofelia', nome: 'Ofélia', papel: 'a escrivã fantasma', casa: 9, voz: 900, spr: sprT2_5('ofelia', 0.5, true) },
  musgo: { k: 'musgo', nome: 'Musgo', papel: 'o jardineiro', casa: 9, voz: 120, spr: sprT2_5('musgo', 0.5) },
  cidaGata: { k: 'cidaGata', nome: 'Dona Cida nº 7', papel: 'a gata', casa: 6, voz: 1300, spr: sprT2_5('cida', 0.36) }
};
for (const [k, D] of Object.entries(DEF31)) { D.rot = ROT31[k]; D.cond = () => onibusFora3() && ALMAS31().includes(k); D.do31 = true; MORADORES3.push(D); M3[k] = D;
  const pk = k === 'madamePavio' ? 'pavio' : k === 'cidaGata' ? 'cida' : k;
  if (!WHO[k] || k === 'madamePavio' || k === 'cidaGata') WHO[k] = { name: () => D.nome, portrait: () => PT(pk), voice: () => sfx(D.voz < 400 ? 'blipLow' : 'blip', D.voz), col: '#f0e8d8' }; }
// a criançada vai à escola de manhã
for (const k of ['tonico', 'lurdinha']) { const D = M3[k]; if (!D) continue; const r0 = D.rot; D.rot = h => (onibusFora3() && G.flags.ruas31 && h >= 8 && h < 11) ? ['escolaAluno', 'sentado'] : (onibusFora3() && h >= 14 && h < 16 && k === 'tonico') ? ['onibusR', 'correr'] : r0(h); }
// noite do rádio: um dia sim, dois não, o vale se junta em volta do 31
const radio5 = () => onibusFora3() && dia5() % 3 === 0 && H5() >= 18 && H5() < 22.5;
{ for (const D of MORADORES3) if (!D.do31 && !['tonico', 'lurdinha', 'quirino', 'severino'].includes(D.k)) { const r0 = D.rot; D.rot = h => { const r = r0(h); return (radio5() && r[0] === 'fogo') ? ['onibusR', 'sentado'] : r; }; } }
Object.assign(VMLUG, {
  onibusR: [[44, 14], [46, 14], [48, 14], [50, 14], [52, 14], [45, 15], [49, 15], [51, 13]],
  pastelaria: [[45, 21]], escola: [[50, 21]], escolaAluno: [[49, 22], [51, 22]], loja: [[45, 26]], cartorio: [[50, 26]], estufa: [[46, 8], [44, 8]], telhado: [[48, 13]]
});

// ---------- o lugar: garagem, RUA DO 31, estufa ----------
function vmExtraObjs(obj, set, T) {
  if (!onibusFora3()) return;
  for (let y = 10; y <= 15; y++) for (let x = 43; x <= 53; x++) if (T[y][x] === 'grama') set(x, y, 'terra');
  obj('onibus', 44, 11, 9, 2, { nome: 'O ônibus', porta: [46, 13] });
  if (G.flags.ruas31) {
    for (let y = 16; y <= 27; y++) for (const x of [48]) set(x, y, 'terra');
    for (let x = 44; x <= 53; x++) { set(x, 21, 'terra'); set(x, 26, 'terra'); }
    obj('casa', 44, 18, 4, 3, { porta: [45, 21], v: 6, nome: 'Pastelaria do Seu Ozório', placa: 'pastel' });
    obj('casa', 49, 18, 4, 3, { porta: [50, 21], v: 7, nome: 'Escola da Profª Neide', placa: 'escola' });
    obj('casa', 44, 23, 4, 3, { porta: [45, 26], v: 8, nome: 'Loja da Madame Pavio', placa: 'velas' });
    obj('casa', 49, 23, 4, 3, { porta: [50, 26], v: 9, nome: 'Cartório da Ofélia', placa: 'cartorio' });
    obj('estufa', 44, 5, 5, 3, { nome: 'Estufa do Musgo', porta: [46, 8] });
    VMG.casas.push([45, 21], [50, 21], [45, 26], [50, 26]);
  }
}
{ const _va = vmArt; vmArt = function (o, noite) {
  if (o.k === 'onibus') return onibusArt5(noite, 0);
  if (o.k === 'estufa') return memo3('estufa5', () => { const w = o.w * 16, h = o.h * 16 + 14, c = mk(w, h), x = c.getContext('2d'); x.fillStyle = '#5a4a3a'; x.fillRect(0, h - 4, w, 4); x.fillStyle = 'rgba(190,230,220,0.55)'; x.beginPath(); x.moveTo(2, h - 4); x.lineTo(2, 12); x.quadraticCurveTo(w / 2, -6, w - 2, 12); x.lineTo(w - 2, h - 4); x.fill(); x.strokeStyle = '#6a5a4a'; for (let i = 0; i <= 5; i++) { const xx = 2 + i * (w - 4) / 5; x.beginPath(); x.moveTo(xx, h - 4); x.lineTo(xx, 10 - (i % 5 ? 4 : 0)); x.stroke(); } for (let i = 0; i < 10; i++) { x.fillStyle = ['#4a9a4a', '#6aba5a', '#e8a040', '#e86a8a'][i % 4]; x.fillRect(6 + i * 7 % (w - 10), h - 14 + (i % 3) * 3, 4, 5); } return c; });
  const c = _va.apply(this, arguments);
  if (o.k === 'casa' && o.placa) { const k = 'pl5' + o.placa + (noite ? 'n' : ''); return A3[k] || (A3[k] = (() => { const g = mk(c.width, c.height), x = g.getContext('2d'); x.drawImage(c, 0, 0); const px = c.width - 22, py = c.height - 30;
    x.fillStyle = '#5a3a1a'; x.fillRect(px - 1, py - 1, 20, 9); x.fillStyle = '#e8d8b0'; x.fillRect(px, py, 18, 7);
    if (o.placa === 'pastel') { x.fillStyle = '#e8a040'; x.beginPath(); x.ellipse(px + 9, py + 4, 6, 2.5, 0, 3.14, 6.28); x.fill(); x.fillRect(px + 3, py + 4, 12, 1); }
    if (o.placa === 'escola') { x.fillStyle = '#2a4a3a'; x.fillRect(px + 2, py + 1, 14, 5); x.fillStyle = '#ffffff'; x.fillRect(px + 4, py + 3, 3, 1); x.fillRect(px + 9, py + 2, 1, 3); x.fillRect(px + 8, py + 3, 3, 1); x.fillStyle = '#c8a050'; x.fillRect(c.width / 2 - 2, 0, 4, 4); }
    if (o.placa === 'velas') { for (let i = 0; i < 3; i++) { x.fillStyle = '#f0e8d8'; x.fillRect(px + 3 + i * 5, py + 2, 2, 4); x.fillStyle = '#ffb040'; x.fillRect(px + 3 + i * 5, py + 1, 2, 1); } }
    if (o.placa === 'cartorio') { x.fillStyle = '#f4f0e4'; x.fillRect(px + 4, py + 1, 8, 5); x.fillStyle = '#3a4a8a'; x.fillRect(px + 12, py, 1, 6); x.fillStyle = '#e8e8f8'; x.fillRect(px + 13, py - 1, 2, 3); }
    return g; })()); }
  return c;
}; }
// o ônibus: visto de lado, frente para a esquerda. Creme com faixa azul e laranja, letreiro "31", musgo no para-choque
function onibusArt5(noite, f) {
  const k = 'bus5' + (noite ? 'n' : ''); if (A3[k]) return A3[k];
  const w = 144, h = 60, c = mk(w, h), x = c.getContext('2d'), base = h - 6;
  x.fillStyle = 'rgba(0,0,0,0.3)'; x.beginPath(); x.ellipse(w / 2, base + 3, w / 2 - 4, 4, 0, 0, 7); x.fill();
  // carroceria
  x.fillStyle = '#e8dcc0'; x.beginPath(); x.moveTo(8, base - 6); x.lineTo(6, 14); x.quadraticCurveTo(8, 4, 20, 4); x.lineTo(w - 6, 4); x.quadraticCurveTo(w - 2, 4, w - 2, 10); x.lineTo(w - 2, base - 6); x.closePath(); x.fill();
  x.fillStyle = '#c8bca0'; x.fillRect(6, 4, w - 8, 3); x.fillStyle = '#d8ccb0'; x.fillRect(20, 1, w - 40, 4);   // teto e capô de ventilação
  x.fillStyle = '#3a6ab0'; x.fillRect(6, base - 22, w - 8, 4); x.fillStyle = '#e8802a'; x.fillRect(6, base - 18, w - 8, 2);   // faixas
  x.fillStyle = '#8a8070'; x.fillRect(6, base - 8, w - 8, 3);   // saia
  // vidros: para-brisa curvo, porta, janelas
  const vidro = noite ? '#f0c860' : '#4a6a90', ref = noite ? '#ffe8a0' : '#8ab0d0';
  x.fillStyle = vidro; x.beginPath(); x.moveTo(8, 32); x.lineTo(8, 14); x.quadraticCurveTo(10, 8, 20, 8); x.lineTo(20, 32); x.fill(); x.fillStyle = ref; x.fillRect(10, 12, 2, 10);
  x.fillStyle = '#5a5a60'; x.fillRect(22, 10, 13, base - 12); x.fillStyle = vidro; x.fillRect(23, 11, 5, 22); x.fillRect(29, 11, 5, 22); x.fillRect(23, 35, 5, base - 38); x.fillRect(29, 35, 5, base - 38);   // porta sanfona
  for (let i = 0; i < 7; i++) { const wx = 38 + i * 14.5; x.fillStyle = '#5a5a60'; x.fillRect(wx - 1, 9, 14, 21); x.fillStyle = vidro; x.fillRect(wx, 10, 12, 19); x.fillStyle = ref; x.fillRect(wx + 1, 11, 2, 6); x.fillStyle = 'rgba(0,0,0,0.25)'; x.fillRect(wx, 20, 12, 1); }
  // letreiro "31" (pontinhos laranja)
  x.fillStyle = '#1a1a1a'; x.fillRect(9, 5, 11, 6); x.fillStyle = '#ff9a2a';
  const D = { 3: ['111', '001', '011', '001', '111'], 1: ['010', '110', '010', '010', '111'] };
  [3, 1].forEach((d, i) => D[d].forEach((row, ry) => [...row].forEach((v, rx) => { if (v === '1') x.fillRect(10 + i * 5 + rx, 5 + ry, 1, 1); })));
  // farol, para-choque, retrovisor
  x.fillStyle = noite ? '#fff8d0' : '#e8e8d0'; x.fillRect(3, base - 14, 5, 4); x.fillStyle = '#e8802a'; x.fillRect(3, base - 9, 4, 2);
  x.fillStyle = '#7a7a80'; x.fillRect(2, base - 7, 8, 3); x.fillRect(w - 6, base - 7, 6, 3);
  x.fillStyle = '#3a3a40'; x.fillRect(2, 12, 2, 8); x.fillRect(0, 12, 3, 2);
  x.fillStyle = '#c84a3a'; x.fillRect(w - 4, base - 14, 3, 4);   // lanterna traseira
  // rodas
  for (const rx of [26, w - 26]) { x.fillStyle = '#1a1a1e'; x.beginPath(); x.arc(rx, base - 2, 8, 0, 7); x.fill(); x.fillStyle = '#9a9aa0'; x.beginPath(); x.arc(rx, base - 2, 4, 0, 7); x.fill(); x.fillStyle = '#5a5a60'; x.fillRect(rx - 1, base - 3, 2, 2); x.fillStyle = '#c8bca0'; x.beginPath(); x.arc(rx, base - 6, 11, 3.14, 6.28); x.lineTo(rx + 11, base - 6); x.fill(); x.fillStyle = '#1a1a1e'; x.beginPath(); x.arc(rx, base - 2, 8, 3.3, 6.1); x.fill(); x.fillStyle = '#9a9aa0'; x.beginPath(); x.arc(rx, base - 2, 4, 0, 7); x.fill(); }
  // ferrugem e musgo
  for (let i = 0; i < 9; i++) { x.fillStyle = i % 2 ? '#a8603a' : '#8a4a2a'; x.fillRect(40 + (i * 37) % 90, base - 10 + (i % 3), 2, 1); }
  for (let i = 0; i < 14; i++) { x.fillStyle = i % 3 ? '#5a8a3a' : '#7aaa4a'; x.fillRect(8 + (i * 29) % (w - 16), base - 6 + (i % 2), 3, 2); }
  x.fillStyle = 'rgba(0,0,0,0.12)'; x.fillRect(6, base - 30, w - 8, 1);
  // placa traseira
  x.fillStyle = '#e8e8e0'; x.fillRect(w - 18, base - 13, 10, 4); x.fillStyle = '#3a3a40'; x.fillRect(w - 16, base - 12, 6, 1);
  return A3[k] = c;
}
// luzes do 31: faróis de noite (luz sem fogo), janelas
function vmLuzesExtra(furo) {
  if (!onibusFora3()) return; const o = VMG.objs.find(q => q.k === 'onibus'); if (!o) return;
  const bx0 = o.x * 16, by0 = (o.y + o.h) * 16;
  for (let i = 0; i < 6; i++) furo(bx0 - 6 - i * 14, by0 - 6 + i * 2, 18 + i * 3, 0.75 - i * 0.08);   // facho do farol
  for (let i = 0; i < 4; i++) furo(bx0 + 40 + i * 28, by0 - 30, 22, 0.6);
}
// a gata no teto do ônibus, a Ofélia na janela, o rádio tocando, a garotada subindo
{ const _vd = vmDesenha; vmDesenha = function (t) {
  _vd.apply(this, arguments);
  if (!onibusFora3() || !VM.npcs) return;
  const o = VMG.objs.find(q => q.k === 'onibus'); if (!o) return; const [cx, cy] = VM.cam, sx = o.x * 16 - cx, sy = (o.y + o.h) * 16 - 60 - cy;
  const gata = VM.npcs.find(n => n.k === 'cidaGata' && n.lug === 'telhado'); if (gata && gata.ativ === 'dormir' && H5() >= 10 && H5() < 16) { const c = sprT2_5('cida', 0.36)({ dir: [0, 1], anda: false }, 0); if (c) bx.drawImage(c, sx + 70, sy - c.height + 3); if (t % 90 < 45) txt('z', sx + 82, sy - 16, { col: '#e8e8f8' }); }
  const of = VM.npcs.find(n => n.k === 'ofelia' && n.sumiu === false && n.lug === 'onibusR'); const fase = fase3();
  if (!of && (fase === 'noite' || fase === 'madrugada') && ALMAS31().includes('ofelia')) { bx.globalAlpha = 0.5 + Math.sin(t / 30) * 0.2; bx.fillStyle = '#a8d0ff'; bx.beginPath(); bx.ellipse(sx + 97, sy + 22, 3, 4, 0, 0, 7); bx.fill(); bx.globalAlpha = 1; }
  if (radio5() || VM.radioLigado > 0) { if (VM.radioLigado > 0) VM.radioLigado--; if (t % 24 === 0) VM.part.push({ x: o.x * 16 + 30 + Math.random() * 90, y: (o.y) * 16 + 2, vx: (Math.random() - 0.5) * 0.3, vy: -0.4, life: 50, c: ['#ffe070', '#ff9ac0', '#a0e8ff'][Math.floor(Math.random() * 3)], s: 2 }); }
  // música: o rádio toca quando você está perto do 31 na noite do rádio
  const perto = Math.hypot(VM.px - (o.x * 16 + 72), VM.py - (o.y * 16 + 20)) < 130;
  if ((radio5() || VM.radioLigado > 0) && perto) { if (AU.curName !== 'radio31') { VM.musAntes = AU.curName; playMusic('radio31'); } }
  else if (AU.curName === 'radio31') playMusic(VM.musAntes || null);
}; }
Object.assign(TRACKS, { radio31: {   // original: um samba-canção de rádio velho, com chiado de bateria leve
  bpm: 104, bars: 8, chords: 'C Am Dm G C A Dm G', bass: 'oct8', bassVol: 0.12,
  lead: 'E5:3 G5:1 A5:2 G5:2 E5:4 C5:4 | A4:2 C5:2 E5:2 G5:2 A5:6 .:2 | F5:3 E5:1 D5:2 F5:2 A5:4 D5:4 | B4:2 D5:2 F5:2 G5:2 B4:6 .:2 | E5:2 G5:2 C6:4 B5:2 A5:2 G5:4 | C#5:2 E5:2 A5:4 G5:2 E5:2 C#5:4 | D5:2 F5:2 A5:2 C6:2 B5:2 A5:2 F5:4 | G5:4 D5:4 B4:4 G4:4',
  leadVol: 0.06, lead2: 'C4:4 E4:4 G4:4 E4:4 | A3:4 C4:4 E4:4 C4:4 | D4:4 F4:4 A4:4 F4:4 | G3:4 B3:4 D4:4 B3:4 | C4:4 E4:4 G4:4 E4:4 | A3:4 C#4:4 E4:4 C#4:4 | D4:4 F4:4 A4:4 F4:4 | G3:4 B3:4 D4:4 F4:4',
  lead2Wave: 0.25, lead2Vol: 0.025, drums: 'k.h.s.hkk.h.s.h.', hatVol: 0.025 } });

// ---------- dentro do 31 ----------
function bgOnibusDentro5(t) {
  const noite = ['noite', 'madrugada'].includes(fase3());
  bx.fillStyle = '#2a2622'; bx.fillRect(0, 0, W, H);
  const cx = W / 2, vy = 70;   // ponto de fuga: o para-brisa lá na frente
  // teto e luzes
  bx.fillStyle = '#d8d0c0'; bx.beginPath(); bx.moveTo(0, 0); bx.lineTo(W, 0); bx.lineTo(cx + 60, vy - 30); bx.lineTo(cx - 60, vy - 30); bx.fill();
  for (let i = 0; i < 5; i++) { const k = i / 5, y = 6 + k * (vy - 36), w = 40 * (1 - k) + 6; bx.fillStyle = noite ? '#fff0b0' : '#f4f0e0'; bx.fillRect(cx - w / 2, y, w, 3); }
  // paredes com janelas
  for (const s of [-1, 1]) { bx.fillStyle = '#c8bca0'; bx.beginPath(); bx.moveTo(cx + s * W / 2, 0); bx.lineTo(cx + s * 60, vy - 30); bx.lineTo(cx + s * 60, vy + 40); bx.lineTo(cx + s * W / 2, H); bx.fill();
    for (let i = 0; i < 5; i++) { const k0 = i / 5, k1 = (i + 0.8) / 5, X = k => cx + s * (W / 2 - k * (W / 2 - 60)), Yt = k => 20 + k * (vy - 50), Yb = k => 110 - k * (110 - vy - 10);
      bx.fillStyle = noite ? '#1a2240' : '#8ab8d8'; bx.beginPath(); bx.moveTo(X(k0), Yt(k0)); bx.lineTo(X(k1), Yt(k1)); bx.lineTo(X(k1), Yb(k1)); bx.lineTo(X(k0), Yb(k0)); bx.fill();
      if (!noite) { bx.fillStyle = '#5a9a4a'; bx.beginPath(); bx.moveTo(X(k0), Yb(k0) - 8 * (1 - k0)); bx.lineTo(X(k1), Yb(k1) - 6 * (1 - k1)); bx.lineTo(X(k1), Yb(k1)); bx.lineTo(X(k0), Yb(k0)); bx.fill(); }
      else { bx.fillStyle = '#ffe8a0'; bx.fillRect(X((k0 + k1) / 2), Yt(k0) + 6, 1, 1); } } }
  // para-brisa, painel, volante, o banco do motorista, o boné, o rádio
  bx.fillStyle = noite ? '#141a30' : '#a8d0e8'; bx.fillRect(cx - 58, vy - 28, 116, 40); bx.fillStyle = '#4a4a50'; bx.fillRect(cx - 60, vy + 10, 120, 12);
  bx.fillStyle = '#3a6ab0'; bx.fillRect(cx - 58, vy - 28, 116, 3);
  bx.strokeStyle = '#2a2a30'; bx.lineWidth = 3; bx.beginPath(); bx.ellipse(cx - 34, vy + 14, 11, 5, 0, 0, 7); bx.stroke(); bx.lineWidth = 1;
  bx.fillStyle = '#5a3a2a'; bx.fillRect(cx - 44, vy + 18, 20, 16);   // o banco do motorista, vazio
  bx.fillStyle = '#2a3a6a'; bx.beginPath(); bx.ellipse(cx - 8, vy + 9, 7, 3, 0, 3.14, 6.28); bx.fill(); bx.fillRect(cx - 4, vy + 8, 8, 2);   // o boné no painel
  bx.fillStyle = '#6a5a4a'; bx.fillRect(cx + 16, vy + 11, 16, 7); bx.fillStyle = (VM.radioLigado > 0 || radio5()) && t % 20 < 14 ? '#ffb040' : '#5a4020'; bx.fillRect(cx + 18, vy + 13, 6, 3); bx.fillStyle = '#c8c8c8'; bx.fillRect(cx + 27, vy + 12, 2, 2);
  // corredor e bancos
  bx.fillStyle = '#4a4440'; bx.beginPath(); bx.moveTo(cx - 30, H); bx.lineTo(cx - 8, vy + 22); bx.lineTo(cx + 8, vy + 22); bx.lineTo(cx + 30, H); bx.fill();
  for (let i = 4; i >= 0; i--) { const k = i / 5, sc = 1 - k * 0.8, y = H - 30 - k * (H - vy - 60), w = 70 * sc, hh = 34 * sc;
    for (const s of [-1, 1]) { const x0 = cx + s * (20 * sc + 6) - (s < 0 ? w : 0); bx.fillStyle = '#7a3a2a'; bx.fillRect(x0, y - hh, w, hh); bx.fillStyle = '#9a4a32'; bx.fillRect(x0, y - hh, w, 4 * sc); bx.fillStyle = '#c8c8c8'; bx.fillRect(x0 + (s < 0 ? w - 3 : 0), y - hh - 3 * sc, 3, 3 * sc); } }
  // barras de segurar
  bx.strokeStyle = '#a8a8b0'; bx.beginPath(); bx.moveTo(0, 14); bx.lineTo(cx - 50, vy - 26); bx.moveTo(W, 14); bx.lineTo(cx + 50, vy - 26); bx.stroke();
  for (let i = 0; i < 6; i++) { const k = i / 6, x0 = k * (cx - 50), y0 = 14 + k * (vy - 40); bx.strokeStyle = '#b8b8c0'; bx.beginPath(); bx.moveTo(x0 + 10, y0); bx.lineTo(x0 + 10, y0 + 10 * (1 - k) + 3); bx.stroke(); }
  if (VM.radioLigado > 0 || radio5()) for (let i = 0; i < 3; i++) { const p = ((t + i * 20) % 60) / 60; bx.fillStyle = `rgba(255,224,112,${1 - p})`; bx.fillRect(cx + 22 + Math.sin(t / 7 + i) * 6, vy + 6 - p * 26, 2, 2); }
  vinheta3(0.4);
}
async function entrarOnibus5() {
  const temTiago = G.grupo3.some(m => m.id === 'tiago');
  cena3(t => bgOnibusDentro5(t), [atorEu(110, 214)]); await fadeIn(12);
  if (!G.flags.dentro31) { G.flags.dentro31 = true; await say('* O cheiro é o mesmo: banco de couro, poeira, café velho. Do lado de fora, o vale espia pelas janelas com a cara grudada no vidro.'); }
  for (;;) {
    const d = dia5();
    const ops = [
      { k: 'radio', label: 'Ligar o rádio', d: 'Uma voz que canta sozinha, num mundo onde música só existe se alguém toca.' + (G.flags.radioDia5 === d ? ' (já ouviu hoje)' : ' (1ª vez no dia: +1 Inspiração)') },
      { k: 'buzina', label: 'Buzinar', d: 'Você sabe o que vai acontecer. Você vai fazer assim mesmo.' },
      { k: 'viajar', label: 'Viajar (expedição de ônibus)', d: temTiago ? 'O Tiago dirige: a expedição gasta 1 hora em vez de 3. Uma vez por dia (o motor bebe Vão).' + (G.flags.viagemDia5 === d ? ' (já foi hoje)' : '') : 'Ninguém aqui sabe dirigir... ainda.', disabled: !temTiago || G.flags.viagemDia5 === d },
      { k: 'banco', label: 'O banco do motorista', d: 'Vazio. Um boné no painel.' },
      { k: 'sair', label: 'Descer', d: 'Voltar para o vale.' }];
    const i = await list({ x: -OXW() + Math.max(6, W - 190), y: 40, w: 180, title: 'O 31', items: ops, desc: n => ops[n] && ops[n].d, descY: 200, allowDisabled: true });
    const k = i < 0 ? 'sair' : ops[i].k;
    if (k === 'sair') break;
    if (k === 'radio') { VM.radioLigado = 1800; VM.musAntes = VM.musAntes || AU.curName; playMusic('radio31');
      const L = ['* Chiado. Chiado. E então, do meio do chiado, um violão. Uma voz cantando numa língua que ninguém do vale fala. Os do ônibus falam. Ninguém comenta. Todo mundo fica quieto, junto.', '* A Profª Neide bate o pé no ritmo. O Seu Ozório sabe a letra inteira. Ele canta errado de propósito, para a Neide corrigir.', '* Lá fora, a Lurdinha e o Tonico dançam em volta do ônibus. A Dona Fia diz que é coisa do demônio e dança também.', '* A Lume encosta a cabeça na janela. "Como é que ela canta sem ninguém tocar?" — Ninguém sabe responder. Ninguém quer.'];
      await say(L[(G.flags.radioN5 = (G.flags.radioN5 || 0) + 1) % L.length]);
      if (G.flags.radioDia5 !== d) { G.flags.radioDia5 = d; G.inspira3 = Math.min(4, (G.inspira3 || 0) + 1); await say('[+1 Inspiração.]', 'sis'); } }
    if (k === 'buzina') { sfx('crit'); sfx('blipLow', 90); shake(8); for (const n of VM.npcs || []) { n.bolha = { t: 80, s: '!' }; if (n.k === 'galinha') n.cam = vmCaminho(Math.floor(n.x / 16), Math.floor(n.y / 16), ri5(5, 30), ri5(5, 25)).slice(0, 12); } for (const a of (VIDA5.L || [])) if (a.k === 'passaro') { a.voa = 140; a.vx = (Math.random() - 0.5) * 3; a.vy = -2; }
      const L = ['* FOOOOOM. — No vale inteiro, todo mundo pula. As galinhas saem voando, o que é raro. O Tonico aplaude. A Dona Fia derruba a arruda.', '* FOOOOOM. — Lá de longe, o Vô Quirino: "O DRAGÃO DE FERRO ACORDOU!" Ele sabe que não é dragão. Ele gosta de dizer assim.', '* FOOOOOM. — O Zacarias corre até o ônibus de martelo na mão, pronto para consertar alguma coisa. Não tem nada para consertar. Ele fica meio decepcionado.', '* FOOOOOM. — A Madame Pavio, sem levantar os olhos do balcão: "Toda vez." — Toda vez.'];
      await say(L[(G.flags.buzN5 = (G.flags.buzN5 || 0) + 1) % L.length]); }
    if (k === 'banco') { await say('* O banco do motorista está gasto no formato de alguém. O boné azul continua no painel, aba virada para o volante.'); await say('* Ninguém senta aí. Ninguém precisa explicar por quê.'); if (temTiago && !G.flags.tiagoBanco5) { G.flags.tiagoBanco5 = true; await say('Eu era o cobrador. Eu nunca dirigi. — Mas se precisar, eu levo. Devagar. Do jeito que eu aprendi olhando.', 'tiago'); } }
    if (k === 'viajar' && temTiago && G.flags.viagemDia5 !== d) {
      G.flags.viagemDia5 = d;
      if (!G.flags.viagem5) { G.flags.viagem5 = true; await say('* O Tiago senta num banco do lado, nunca no do motorista. Estica a perna, alcança os pedais. O motor tosse, tosse, e pega. O vale inteiro corre atrás do ônibus até a porteira.', 'tiago'); await say('* Na estrada de terra, um carroceiro de Auren vê o 31 vindo, larga as rédeas e reza. O cavalo não reza. O cavalo corre.'); }
      const h0 = G.hora3; await fadeOut(10); await escolherExpedicao3(); if (G.hora3 - h0 >= 180) G.hora3 -= 120; return 'saiu';
    }
  }
  await fadeOut(8); if (AU.curName === 'radio31' && !(VM.radioLigado > 0)) playMusic(VM.musAntes || null);
}

// ---------- serviços diários dos seis ----------
Object.assign(EQ3, { velaAmbar5: { nm: 'Vela de Âmbar', slot: 'amuleto', who: ['bau', 'lume', 'rita', 'tiago'], mod: { mdef: 6, mag: 3 }, fx: [], d: 'Da loja da Madame Pavio. Queima sem gastar. +6 RESIST, +3 MAG.' } });
const REFEICAO5 = { pastel: ['Pastel do 31', '+12% ATQ e MAG'], caldo: ['Caldo de Feijão', '+15% PV'], cafe: ['Café com rapadura', '+25 de Tensão'] };
{ const _a3R = arena3; arena3 = function (cfg) { const p = _a3R.apply(this, arguments); const R = G.refeicao3;
  if (AR && R && R.n > 0 && !cfg.semPremio) { R.n--; for (const u of AR.u) if (u.lado === 'p' && !u.invocada) { if (R.k === 'pastel') { u.atkF = Math.round(u.atkF * 1.12); u.atkM = Math.round(u.atkM * 1.12); } if (R.k === 'caldo') { u.mhp = Math.round(u.mhp * 1.15); u.hp = Math.round(u.hp * 1.15); } } if (R.k === 'cafe') AR.tensao = Math.min(100, (AR.tensao || 0) + 25); falaArena(REFEICAO5[R.k][0] + ' do Seu Ozório: ' + REFEICAO5[R.k][1] + ' (' + R.n + ' lutas depois desta)'); if (!R.n) G.refeicao3 = null; }
  return p; }; }
const SERV5 = {
  ozorio: async () => { const d = dia5(); if (G.flags.refDia5 === d) return; const ks = Object.keys(REFEICAO5), ops = ks.map(k => ({ label: REFEICAO5[k][0], d: REFEICAO5[k][1] + ' nas próximas 3 lutas.' })); ops.push({ label: 'Agora não', d: '' });
    const i = await list({ x: -OXW() + Math.max(6, (W - 180) / 2), y: 60, w: 180, title: 'Cardápio do dia', items: ops, desc: n => ops[n] && ops[n].d, descY: 196 }); if (i < 0 || i >= ks.length) return;
    G.flags.refDia5 = d; G.refeicao3 = { k: ks[i], n: 3 }; sfx('item'); await say(['Pastel quentinho. Cuidado que o vento sai fervendo.', 'Caldo grosso, de levantar defunto. — Força de expressão, Dona Ofélia! Força de expressão!', 'Café passado no pano e rapadura. Como na rodoviária. O senhor lembra da rodoviária? — Ah. É. O senhor não lembra de muita coisa de lá.'][i], 'ozorio'); },
  musgo: async () => { const d = dia5(); if (G.flags.colhDia5 === d) return; const ops = [{ label: '2 de madeira', d: 'Galho seco e tronco caído.' }, { label: '2 de pedra', d: 'Ele cava. Ele gosta de cavar.' }, { label: 'Maçãs', d: 'Uma cesta. A Dona Cotinha ia gostar.' }, { label: 'Agora não', d: '' }];
    const i = await list({ x: -OXW() + Math.max(6, (W - 170) / 2), y: 60, w: 170, title: 'Colheita do Musgo', items: ops, desc: n => ops[n].d, descY: 196 }); if (i < 0 || i === 3) return;
    G.flags.colhDia5 = d; const V3 = vila3(); if (i === 0) V3.mat.madeira = (V3.mat.madeira || 0) + 2; if (i === 1) V3.mat.pedra = (V3.mat.pedra || 0) + 2; if (i === 2) G.flags.macas5 = true;
    sfx('item'); await say(['* O Musgo estende um braço de pedra e musgo, devagar, com um feixe de lenha. Ele faz um barulho que parece riso de pedra rolando.', '* O Musgo afunda a mão no chão e tira duas pedras redondas. Ele limpa as pedras antes de entregar. Ele é educado.', '* Uma cesta de maçãs vermelhas, uma com uma florzinha espetada em cima. (Leve para a Dona Cotinha.)'][i]); },
  ofelia: async () => { const d = dia5(); if (G.flags.seloDia5 === d) return; if ((G.cobres3 || 0) < 30) { await say('Dois selos, trinta cobres, senhor. Fantasma também tem custo. — Volte quando tiver.', 'ofelia'); return; }
    const r = await escolhaD20('* A Ofélia mergulha a pena no tinteiro e espera. (2 Tintas por 30 cobres, uma vez por dia)', [{ curto: 'Pagar', txt: '30 cobres.' }, { curto: 'Depois', txt: 'Hoje não.' }], 'n'); if (r.i !== 0) return;
    G.cobres3 -= 30; G.flags.seloDia5 = d; itens3().tinta = (itens3().tinta || 0) + 2; sfx('item'); await say('Selado e assinado. A tinta vai lembrar de quem escreveu com ela. Tinta boa lembra.', 'ofelia'); },
  madamePavio: async () => { for (;;) { const ops = [{ k: 'frasco', label: 'Frasco de Âmbar', right: '45c', d: 'Cura na luta. +1 frasco.' }, { k: 'tinta', label: 'Tinta de Superfície', right: '30c', d: 'Para o Grimório. +1 tinta.' }, { k: 'vela', label: 'Vela de Âmbar', right: '120c', d: G.flags.vela5 ? 'Já é sua.' : 'Amuleto: +6 RESIST, +3 MAG. Só tenho uma.', disabled: !!G.flags.vela5 }, { k: 'sair', label: 'Sair', d: '' }];
    const i = await list({ x: -OXW() + Math.max(6, (W - 190) / 2), y: 56, w: 190, title: 'Loja da Madame Pavio (' + (G.cobres3 || 0) + 'c)', items: ops, desc: n => ops[n] && ops[n].d, descY: 196, allowDisabled: true }); if (i < 0 || ops[i].k === 'sair') return;
    const pr = { frasco: 45, tinta: 30, vela: 120 }[ops[i].k]; if ((G.cobres3 || 0) < pr) { await say('Sem cobre, sem vela, querido. E NÃO, eu não sou desses Pavios.', 'madamePavio'); continue; }
    G.cobres3 -= pr; if (ops[i].k === 'frasco') itens3().frasco = (itens3().frasco || 0) + 1; if (ops[i].k === 'tinta') itens3().tinta = (itens3().tinta || 0) + 1; if (ops[i].k === 'vela') { G.flags.vela5 = true; darEquip3('velaAmbar5'); } sfx('item'); } },
  cidaGata: async () => { const d = dia5(), ks = Object.keys(EXPED3).filter(k => !EXPED3[k].cond || EXPED3[k].cond()); if (!ks.length) return;
    if (!G.flags.cidaFarta5 || G.flags.cidaFarta5.d !== d) G.flags.cidaFarta5 = { d, k: ks[d % ks.length] };
    const E = EXPED3[G.flags.cidaFarta5.k]; await say('Psiu. Hoje ' + E.nm + ' está FARTO. Eu vi um passarinho falar isso para outro passarinho. Vai lá hoje e traz o dobro. Metade do dobro. Mais do que o normal.', 'cidaGata'); await say('[Expedição FARTA do dia: ' + E.nm + ' (+50% de material).]', 'sis'); },
  neide: async () => { const d = dia5(); if (G.flags.aulaDia5 === d) { await say('Uma pergunta por dia. Cabeça cheia não aprende, transborda.', 'neide'); return; }
    const Q = AULA5.filter(q => !G.flags['aula5_' + q.k] && (!q.cond || q.cond())); if (!Q.length) { await say('Você já respondeu tudo que eu sei perguntar. Agora é você que me ensina. — Senta aí e me conta da viagem.', 'neide'); return; }
    const q = Q[0]; await say('Chamada! — Pergunta do dia: ' + q.p, 'neide');
    const r = await escolhaD20('* A turma inteira (Tonico, Lurdinha e uma galinha) olha para você.', q.ops.map(o => ({ curto: o, txt: o })), 'n');
    G.flags.aulaDia5 = d;
    if (r.i === q.c) { G.flags['aula5_' + q.k] = true; for (const m of G.grupo3) m.xp3 = (m.xp3 || 0) + 80; G.inspira3 = Math.min(4, (G.inspira3 || 0) + 1); sfx('item'); await say('Certo! Dez. Estrelinha na tampa. — [O grupo ganha 80 de experiência. +1 Inspiração.]', 'neide'); }
    else await say('Errado. Mas errou com convicção, isso eu respeito. Amanhã tem outra chance.', 'neide'); }
};
const AULA5 = [
  { k: 'farol', p: 'O que o baú engoliu no alto do morro de Auren?', ops: ['Um farol inteiro', 'O escuro', 'Um bispo'], c: 1 },
  { k: 'kaarvo', p: 'Qual Pilar votou SIM porque foi mordido?', ops: ['O Dragão Pesado', 'A Santa', 'O Lobo do Inverno'], c: 2, cond: () => !!G.flags.c5Lobo3 },
  { k: 'ninho', p: 'Como se chama o juiz do Ninho do Norte?', ops: ['Ardósia', 'Granito', 'Basalto'], c: 0, cond: () => !!G.flags.c4Fim3 },
  { k: 'mordomo', p: 'De que é feito o mordomo do vale?', ops: ['Porcelana', 'Areia e vidro', 'Fumaça'], c: 1, cond: () => !!G.flags.c5Amp3 },
  { k: 'filhote', p: 'O dragão do vale nasceu do jeito que foi chocado. De quem é a culpa, segundo o juiz?', ops: ['Do dragão', 'De quem chocou', 'Do inverno'], c: 1, cond: () => !!G.flags.c4Fim3 },
  { k: 'leilao', p: 'No Leilão de Lanternas, o que quase foi vendido?', ops: ['Um ovo', 'Uma coroa', 'Um mapa'], c: 0, cond: () => !!G.flags.c3Fim3 },
  { k: 'pastel', p: 'Quanto custa o pastel de vento da Dona Cotinha?', ops: ['Um cobre', 'Nada: é só vento', 'Uma maçã'], c: 1 },
  { k: 'sete', p: 'Por que todo sete das portas é torto?', ops: ['O Juvenal assina assim', 'O pincel é torto', 'Sete dá azar'], c: 0 }
];
{ const _ex = expedicao3; expedicao3 = async function (k) {
  const V3 = vila3(), m0 = Object.assign({}, V3.mat), F = G.flags.cidaFarta5, farta = F && F.d === dia5() && F.k === k;
  const r = await _ex.apply(this, arguments);
  if (farta) { const L = []; for (const m in V3.mat) { const g = (V3.mat[m] || 0) - (m0[m] || 0); if (g > 0) { const b = Math.ceil(g * 0.5); V3.mat[m] += b; L.push(MAT3[m].nm + ' +' + b); } } if (L.length) { G.flags.cidaFarta5 = null; await panel(['A Dona Cida tinha razão: estava FARTO.', ...L.map(s => '  ' + s)], { title: 'Fofoca da gata', x: -OXW() + Math.max(8, (W - 220) / 2), y: 80, w: 220 }); } }
  return r;
}; }
// falas dos seis (mudam com a história)
Object.assign(FALA5, {
  ozorio: { 2: ['Bom dia! Pastel? Caldo? Café? — Eu cozinhava para um ônibus inteiro, todo dia, ida e volta. Um vale é só um ônibus maior e sem teto.', 'O Seu Afonso salga demais. Eu falei para ele. Ele falou que eu ponho pimenta demais. Agora a gente almoça junto todo dia para brigar.'], 4: ['Dragão come pastel? Come. Come o pastel, o prato e o guardanapo.'], 5: ['O mordomo quis o meu cardápio por escrito, "para o arquivo". Eu escrevi. Ele chorou no caldo. Eu ponho cebola demais, eu sei.'] },
  neide: { 2: ['Casa. Com JANELA QUE ABRE. Faz quanto tempo que eu não abro uma janela? — Desculpa. Eu abro e fecho, abro e fecho. Eu vou parar.', 'Eu tinha aluno no ônibus. Agora tenho aluno no vale: o Tonico, a Lurdinha e uma galinha que vem toda manhã. A galinha é a mais quieta.', 'Chamada: banco quatro? Banco cinco? — Desculpa. Mania.'], 5: ['O mordomo assistiu uma aula minha de pé, no fundo da sala, de luvas. No fim ele bateu palma. Eu fiquei vermelha até a nuca.'] },
  musgo: { 2: ['...', '* O Musgo te oferece uma flor. Ele não fala. A flor fala por ele: é bonita.', '* O Musgo aponta para a estufa, depois para o céu, depois para você. Você entende "obrigado". Pode ser que seja "vai chover". Os dois.'] },
  ofelia: { 2: ['Uma casa com escrivaninha! E uma pena NOVA! — Eu sou fantasma, senhor, mas papel bom eu ainda sinto.', 'O pessoal do vale tem medo de mim. A Dona Fia me deu um chá. Eu não bebo chá. Eu segurei a xícara a tarde inteira por educação.'], 5: ['O mordomo e eu temos o mesmo problema: as pessoas atravessam a gente com o olhar. Ele de vidro, eu de ar. Fizemos um clube. Somos dois.'] },
  madamePavio: { 2: ['Bem-vindo à loja. E NÃO, eu não sou desses Pavios. — Eu sei que vocês têm Pavios aqui. Simpáticos. Mas não sou.', 'O Seu Osvaldo me perguntou se eu precisava de alguém para me acender. Que homem atrevido. Eu aceitei.'], 5: ['Vela que não gasta, querido. Tecnologia. — Tá bom, é âmbar. Mas a palavra "tecnologia" vende mais.'] },
  cidaGata: { 2: ['Miau. — Brincadeira. Eu falo, querido. E sei de TUDO. A Dona Cotinha sabe metade. Eu sei a outra metade e a metade dela.', 'Durmo no teto do ônibus de dia. É quente. É alto. É meu. O resto do vale também é meu, mas ninguém sabe ainda.'], 5: ['Esse mordomo tenta me escovar. Eu deixo. Não conta.'] }
});

// ---------- falas novas do vale sobre o 31 (tecnologia num mundo de vela) ----------
for (const [k, L] of Object.entries({
  zacarias: ['A roda do ônibus não é de madeira. Não é de ferro. É de uma coisa preta que AFUNDA quando você aperta. Eu passei a tarde apertando. Eu preciso saber o que é.', 'Eu desenhei o ônibus por baixo. Tem um monte de cano, nenhum cavalo. Onde ele esconde o cavalo?'],
  quirino: ['Dragão de ferro que dorme na grama, de olho aceso de noite. Eu vivi para ver. Agora posso morrer em paz. — Brincadeira. Agora eu quero ver ele andar.'],
  osvaldo: ['Luz sem fogo. Os olhos do ônibus. Eu, que acendi vela a vida inteira, fiquei uma hora olhando aquilo. Não tem pavio. Não tem chama. É luz que não precisa de ninguém.'],
  fia: ['Essa caixa que canta é coisa do demônio. — Toca de novo aquela da voz grossa.'],
  tonico: ['EU SUBI NO TETO DO ÔNIBUS! A gata me expulsou. Ela tem garra.', 'Quando eu crescer eu vou ser ÔNIBUS.'],
  juvenal: ['Pintaram aquele "31" com luz. Com LUZ, Dita. Eu pinto com tinta feito um bobo.'],
  josue: ['A buzina espantou todos os peixes do rio. Agora eles voltaram, mas olham para o ônibus com raiva.'],
  cotinha: ['Fofoca: a Coroa mandou um homem medir o ônibus com uma corda. Ele foi embora pálido, com a corda dando voltas na mão. Fica de olho, querido.'],
  lurdinha: ['Se tivesse guerra, o ônibus podia passar por cima dos inimigos. Eu só estou falando. Não é um pedido. É um pouco um pedido.']
})) { if (!FALA5[k]) continue; FALA5[k][6] = L; }
{ const _e5 = est5; est5 = function () { return onibusFora3() ? 6 : _e5(); }; }

// ---------- falar com os seis (serviços) e entrar no ônibus ----------
{ const _vf = vmFalar; vmFalar = async function (n) {
  if (n.def && n.def.do31) { n.dir = [0, 1]; await say(falaMorador5(n.k), n.k); if (SERV5[n.k]) await SERV5[n.k](); return; }
  return _vf.apply(this, arguments);
}; }
{ const _vu = vmUsar; vmUsar = async function (o) {
  if (o.k === 'onibus') return entrarOnibus5();
  if (o.k === 'estufa') { await say('* Dentro da estufa é verão o ano inteiro. Tomate, ervas, uma flor azul que ninguém do vale conhece. O Musgo dorme encostado na parede, com um passarinho no ombro.'); return; }
  if (o.k === 'casa' && o.placa) { const t = { pastel: '* Cheiro de pastel e café passado no pano. Um cartaz à mão: "PASTEL DO 31 — vento, carne, queijo, e o de hoje".', escola: '* Uma lousa de verdade, um sino pequeno e cinco carteiras de tábua. Na lousa: "BAÚ se escreve com acento. — Neide".', velas: '* Velas de todos os tamanhos, nenhuma acesa por desperdício. Uma plaquinha: "NÃO somos desses Pavios".', cartorio: '* Papéis empilhados com ordem impecável, uma pena que escreve sozinha quando ninguém olha e um carimbo: "VÁLIDO EM QUALQUER MUNDO".' }[o.placa]; await say(t); return; }
  return _vu.apply(this, arguments);
}; }

// ---------- A CENA: o 31 sai do Vão ----------
HIST_EXTRA3.push(() => {
  const F = G.flags; if (!F.c5Fim3 || F.ruas31) return null;
  return { nm: 'O 31 sai do Vão', d: 'O vale virou vila. Os do ônibus podem, enfim, ter casa.', run: c5Onibus3 };
});
async function c5Onibus3() {
  G.humano3 = true;
  cena3(t => bgVale3(t, 'tarde'), [atorEu(100, 172), atorLume3(136, 170), { x: 190, y: 174, img: t => grande5(pessoa5(M3.zacarias, 0, 'f', 'sentado')) }]); await fadeIn(16);
  await say('[Eu andei pensando. Uma coisa que não é minha de pensar.]', 'sis');
  await say('[O vale virou vila. Tem casa, rua, relógio, lampião. E lá dentro, no Vão, na garagem, tem seis pessoas morando num ÔNIBUS há duas temporadas.]', 'sis');
  await say('Eles gostam do ônibus.', 'me');
  await say('[Eles gostam de JANELA QUE ABRE. A Neide me disse. Duas vezes. A segunda chorando.]', 'sis');
  await say('Então a gente tira o ônibus.', 'me');
  await say('Tirar o... o ÔNIBUS? Pela tampa? Ele não cabe na tampa!', 'lume');
  await say('Ele nunca coube na tampa, Lume. Ele está lá dentro mesmo assim.', 'me');
  await fadeOut(16);
  // no mapa, ao vivo
  G.flags.onibus5 = true; G.hora3 = Math.floor(hora3() / 1440) * 1440 + 17 * 60 + 30; vmConstruir(); vmMontarNPCs();
  VM.px = 40 * 16; VM.py = 16 * 16; VM.dir = [1, 0]; VM.cut5 = { t: 0 };
  for (const n of VM.npcs) if (!n.def || !n.def.do31) { n.sumiu = false; n.cam = []; const [tx, ty] = vmPerto(36 + Math.floor(Math.random() * 6), 14 + Math.floor(Math.random() * 4)); n.x = tx * 16 + 8; n.y = ty * 16 + 12; n.dir = [1, 0]; n.espera = 9999; } else n.sumiu = true;
  VM.ocup = true;
  cena3(t => { VM.tk++; for (const n of VM.npcs) if (n.k === 'filhote') vmAtualizaNPC(n); vmDesenha(t); cut5Desenha(t); }, []); await fadeIn(20);
  await say('* No meio da tarde, no capim do outro lado do rio, você abre a tampa. Mais. Mais. Mais do que uma tampa abre.');
  VM.cut5.fase = 'rasgo'; sfx('rune'); shake(10); await wait(40);
  await say('* O ar RASGA. Um corte de âmbar e escuro, da altura de uma casa. O vale inteiro dá um passo para trás.');
  VM.cut5.fase = 'farol'; await wait(30);
  await say('* De dentro do rasgo, dois olhos de luz branca se acendem. Luz sem fogo. Luz que não tremula.');
  await say('É O DRAGÃO! O DRAGÃO DE FERRO DA HISTÓRIA!', 'quirino');
  VM.cut5.fase = 'sai'; sfx('crit'); sfx('blipLow', 90); shake(14);
  await say('* FOOOOOOOM.');
  for (let i = 0; i < 90; i++) await wait(1);
  VM.cut5.fase = 'fora';
  await say('* E ele sai. Devagar. Roda por roda. Uma casa comprida de metal creme, com uma faixa azul e laranja, um letreiro de luz que diz 31, e musgo no para-choque.');
  await say('* Ele para no capim, solta um suspiro de ar comprimido que faz a Dona Fia rezar em três línguas, e abre a porta. Sozinha. Fsssst.');
  await say('Uma casa... que ANDA. Que ANDA, Dita!', 'juvenal');
  await say('Isso não é roda de madeira. Isso não é roda de NADA que eu conheço.', 'zacarias');
  await say('* E eles descem.');
  for (const n of VM.npcs) if (n.def && n.def.do31) { n.sumiu = false; n.x = 46 * 16 + 8 + Math.random() * 40; n.y = 14 * 16; n.dir = [0, 1]; n.cam = []; n.espera = 9999; }
  if (ALMAS31().includes('ozorio')) await say('Boa tarde, boa tarde! Alguém aqui gosta de pastel? — Não precisa responder. Todo mundo gosta. Eu sou o Ozório.', 'ozorio');
  if (ALMAS31().includes('neide')) await say('Chamada! — Ozório, presente. Musgo, presente. Ofélia... presente, de certa forma. Madame, presente. Dona Cida... onde está a gata? — Presente. Todos. Todos presentes.', 'neide');
  if (ALMAS31().includes('ofelia')) { await say('* Uma moça azul e transparente flutua para fora com uma pena na mão. Metade do vale grita. A Dona Fia não grita: ela vai até a moça e oferece um chá.'); await say('Fantasma educado não morde. — Senta, menina. Você está muito pálida.', 'fia'); }
  if (ALMAS31().includes('madamePavio')) { await say('* Uma senhora-vela, de chama elegante na cabeça, desce olhando os ex-Pavios do vale de cima a baixo.'); await say('Muito prazer. E não. Eu NÃO sou desses Pavios.', 'madamePavio'); await say('...Ninguém perguntou, senhora.', 'osvaldo'); await say('Mas iam.', 'madamePavio'); }
  if (ALMAS31().includes('musgo')) await say('* Um gigante de pedra e musgo desce de lado, pela porta, com cuidado de quem não quer amassar o ônibus. Ele vê a grama do vale. Ele deita na grama. Ele fica.');
  if (ALMAS31().includes('cidaGata')) await say('* Uma gata cor de lavanda desce por último, sobe no teto do ônibus e dorme. Ela já decidiu que mora ali. Ninguém discute com a gata.');
  if (G.grupo3.some(m => m.id === 'tiago')) { await say('* O Tiago sobe os degraus. Para na catraca. Olha o banco do motorista, vazio, e o boné azul no painel.'); await say('...Tá tudo no lugar.', 'tiago'); await say('* Ele desce sem dizer mais nada. A Rita põe a mão no ombro dele e não tira.'); }
  await say('E agora? A gente mora no ônibus aqui fora?', 'ozorio');
  await say('Não. Agora vocês moram em CASA. Com janela que abre.', 'me');
  await say('* A Profª Neide senta no degrau do ônibus e cobre o rosto com as duas mãos. Ninguém diz nada. O Tonico senta do lado dela e oferece a colher de pau.');
  await fadeOut(24); VM.cut5 = null;
  V.scene = 'card3'; const p = cartao3(['Três dias depois.'], { n: 140 }); await fadeIn(16); await p; await fadeOut(10);
  G.flags.ruas31 = true; G.hora3 = Math.floor(hora3() / 1440) * 1440 + 1440 * 3 + 10 * 60; vmConstruir(); vmMontarNPCs(); VM.ocup = false;
  VM.px = 48 * 16; VM.py = 16 * 16;
  cena3(t => { VM.tk++; for (const n of VM.npcs) vmAtualizaNPC(n); vmDesenha(t); }, []); await fadeIn(20);
  await say('* A RUA DO 31. Quatro casas do outro lado do rio, levantadas pelo Zacarias, pelo Musgo (que carregava as vigas sozinho) e pelo vale inteiro.');
  await say('* A pastelaria do Seu Ozório. A escola da Profª Neide, com sino. A loja da Madame Pavio. O cartório da Ofélia. Uma estufa para o Musgo. E o teto do ônibus, para a gata.');
  await say('[Os do ônibus agora vivem no vale. Cada um faz o que fazia, para todo mundo: refeição, colheita, selos, loja, fofoca e aula, UMA VEZ POR DIA. E o 31 está estacionado ao lado da Rua: ENTRE nele (rádio, buzina, e, com o Tiago, viagem rápida).]', 'sis');
  await say('[Noite do rádio: a cada três dias, o vale se junta em volta do 31 depois do pôr do sol. Vale a pena ver.]', 'sis');
  salvar3();
}
function cut5Desenha(t) {
  const C = VM.cut5; if (!C) return; C.t++;
  const o = VMG.objs.find(q => q.k === 'onibus'); if (!o) return; const [cx, cy] = VM.cam, ox = o.x * 16 - cx, oy = (o.y + o.h) * 16 - 60 - cy;
  // o ônibus só aparece quando sai; antes, cobre com o chão
  if (C.fase === 'rasgo' || C.fase === 'farol' || C.fase === 'sai') {
    const rx = ox + 150, ry = oy + 30, k = Math.min(1, (C.rt = (C.rt || 0) + 1) / 30);
    bx.fillStyle = '#100810'; bx.beginPath(); bx.ellipse(rx, ry, 10 * k + 2, 34 * k, 0, 0, 7); bx.fill();
    bx.strokeStyle = '#ffb040'; bx.lineWidth = 2; bx.beginPath(); bx.ellipse(rx, ry, 10 * k + 3, 34 * k + 1, 0, 0, 7); bx.stroke(); bx.lineWidth = 1;
    if (t % 3 === 0) VM.part.push({ x: o.x * 16 + 150 + (Math.random() - 0.5) * 20, y: (o.y + o.h) * 16 - 30 + (Math.random() - 0.5) * 60, vx: (Math.random() - 0.5), vy: -0.5, life: 30, c: '#ffb040', s: 1 });
    if (C.fase !== 'rasgo') { bx.fillStyle = '#fffbe0'; bx.fillRect(rx - 4, ry + 8, 4, 3); bx.fillRect(rx - 4, ry - 2, 4, 3); luz3(rx - 6, ry + 4, 60, '#fff8d0', 0.35); }
    if (C.fase === 'sai') { C.st = (C.st || 0) + 1; const p = Math.min(1, C.st / 90), bxp = Math.round(ox + 150 * (1 - p)); bx.save(); bx.beginPath(); bx.rect(ox - 10, oy - 10, 150 + 10 - 0 + (rx - ox - 150), 90); bx.clip(); bx.drawImage(onibusArt5(false, 0), bxp, oy); bx.restore(); luz3(bxp + 4, oy + 44, 70, '#fff8d0', 0.35); }
  }
}
