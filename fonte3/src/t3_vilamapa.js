// ================= A VILA COMO MAPA EXPLORÁVEL (pedido do usuário: "realmente um mapa explorável, como os mapas de
const ri5 = (a, b) => Math.floor(a + Math.random() * (b - a + 1));
// Auren do jogo 2, com personagens andando e vivendo suas vidas") =================
// Substitui a tela fixa da sede. Você ANDA pelo vale (forma humana de dia, baú à noite). Os prédios aparecem quando são
// construídos; o acampamento vira vila (faseVila3). Moradores têm ROTINA por hora (trabalho de dia, fogueira ao
// entardecer, casa à noite; o Tiago faz a guarda noturna). O relógio anda enquanto você anda (1 min a cada meio segundo).
// INTERAÇÕES (Z perto de alguém ou de alguma coisa): gente = conversa; QUADRO DE AVISOS = história (o "!" no HUD aponta);
// MESA DE OBRAS = construir; PORTÃO = expedição; BARRACÃO = descansar/salvar/equipamento; NINHO = ovo/filhote;
// TENDA DO OTÁVIO = batizar; FORJA = equipamento. X abre o menu do vale (tudo o que a sede tinha).
const VM = { px: 22 * 16 + 8, py: 21 * 16, dir: [0, 1], andando: false, passo: 0, npcs: null, sig: '', cam: [0, 0], part: [], tk: 0, ocup: false, aviso: null, msg: null };
const VMW = 78, VMH = 30;   // v37: o vale cresceu para o leste (o bairro novo do Cap. 8 ganhou terreno próprio, longe da Rua do 31)
const vmTile = (x, y) => (VMG.t[y] && VMG.t[y][x]) || 'arv';
let VMG = { t: [], solido: [], chao: null, objs: [], spots: [], casas: [] };

// ---------- o lugar (tiles) ----------
function vmRio(y) { return 33 + Math.round(Math.sin(y / 4) * 1.2); }
function vmAssinatura() { const P = vila3().pred || {}; return JSON.stringify([P, G.flags.faseVila3 || 1, !!filhote3(), !!G.flags.c5Fim3, !!G.flags.sabreFica3, !!G.flags.lampioes5, !!G.flags.bancada5, !!G.flags.c3Fim3, !!G.flags.c2Fim3]); }
function vmConstruir() {
  const P = vila3().pred || {}, vila = (G.flags.faseVila3 || 1) >= 2;
  const T = []; for (let y = 0; y < VMH; y++) { T.push([]); for (let x = 0; x < VMW; x++) T[y].push('grama'); }
  const set = (x, y, k) => { if (T[y] && x >= 0 && x < VMW) T[y][x] = k; };
  // bosque em volta
  for (let y = 0; y < VMH; y++) for (let x = 0; x < VMW; x++) { const borda = Math.min(x, y, VMW - 1 - x, VMH - 1 - y); if (borda < 2 || (borda < 3 && hash(x, y, 5) % 3 === 0)) set(x, y, 'arv'); }
  // rio e ponte
  for (let y = 0; y < VMH; y++) { const r = vmRio(y); set(r, y, 'agua'); set(r + 1, y, 'agua'); }
  for (const x of [vmRio(15), vmRio(15) + 1]) set(x, 15, 'ponte');
  // trilhas: portão -> praça -> barracão; praça -> ponte; praça -> cozinha; praça -> tenda; praça -> forja
  const trilha = (x0, y0, x1, y1) => { let x = x0, y = y0; while (x !== x1 || y !== y1) { if (T[y][x] === 'grama' || T[y][x] === 'arv') set(x, y, 'terra'); if (x !== x1 && (y === y1 || hash(x, y, 9) % 2)) x += Math.sign(x1 - x); else y += Math.sign(y1 - y); } };
  for (let y = 18; y < VMH; y++) { set(21, y, 'terra'); set(22, y, 'terra'); set(23, y, 'terra'); }
  trilha(22, 15, 21, 10); trilha(22, 15, vmRio(15) - 1, 15); trilha(vmRio(15) + 2, 15, 50, 15); trilha(22, 15, 12, 19); trilha(22, 15, 11, 10); trilha(22, 15, 29, 21);
  for (let y = 12; y <= 18; y++) for (let x = 18; x <= 26; x++) if ((x - 22) ** 2 / 16 + (y - 15) ** 2 / 9 <= 1) set(x, y, 'praca');
  // hortas do outro lado do rio
  for (let y = 18; y <= 24; y++) for (let x = 37; x <= 42; x++) set(x, y, (y % 2) ? 'horta' : 'terra');
  VMG.t = T;
  // ---- objetos (prédios e coisas) ----
  const O = [], S = [];
  const obj = (k, x, y, w, h, o = {}) => { O.push(Object.assign({ k, x, y, w, h }, o)); };
  obj('barracao', 18, 5, 8, 5, { porta: [21, 10], nome: 'Barracão' });
  obj('tenda', 9, 6, 4, 3, { porta: [10, 9], nome: 'Tenda do Otávio' });
  obj('cozinha', 9, 15, 5, 4, { porta: [11, 19], nome: 'Cozinha do Afonso' });
  obj('mesa', 9, 20, 5, 1, { nome: 'Mesa comprida' });
  obj('poco', 17, 18, 1, 1, { nome: 'Poço' });
  obj('varal', 37, 8, 4, 1, { nome: 'Varal da Dona Zélia', passa: true });
  obj('quadro', 25, 12, 1, 1, { nome: 'Quadro de avisos' });
  obj('obras', 19, 12, 1, 1, { nome: 'Mesa de obras' });
  obj('placa', 20, 26, 1, 1, { nome: nomeVila3() });
  obj('fogueira', 22, 15, 1, 1, { nome: P.fogueira ? 'Fogueira comunal' : 'Fogueira' });
  if (P.fogueira) { obj('banco', 20, 13, 1, 1, { passa: true }); obj('banco', 24, 17, 1, 1, { passa: true }); obj('banco', 20, 17, 1, 1, { passa: true }); }
  if (P.forja) obj('forja', 27, 17, 5, 4, { porta: [29, 21], nome: 'Forja da Rita' });
  if (P.torre) obj('torre', 26, 23, 2, 3, { nome: 'Torre de vigia' });
  if (P.ninho) obj('ninho', 27, 7, 3, 2, { nome: 'Ninho' }); else if (G.flags.c2Ovo3) obj('ninhoP', 27, 8, 2, 1, { nome: 'Cesto do ovo', passa: true });
  if (P.relogio) obj('relogio', 15, 12, 2, 3, { nome: 'Relógio da praça' });
  const moradias = vila ? [[4, 11], [4, 16], [4, 21], [9, 24], [14, 24], [37, 26]] : [[4, 12], [4, 17], [9, 24]];
  VMG.casas = [];
  moradias.forEach(([x, y], i) => { if (vila) { obj('casa', x, y, 4, 3, { porta: [x + 1, y + 3], v: i, nome: 'Casa' }); VMG.casas.push([x + 1, y + 3]); } else { obj('barraca', x, y, 3, 2, { porta: [x + 1, y + 2], v: i, nome: 'Barraca' }); VMG.casas.push([x + 1, y + 2]); } });
  if (G.flags.lampioes5 && typeof LAMP5 !== 'undefined') for (const [x, y] of LAMP5) obj('lampiao', x, y, 1, 1, { nome: 'Lampião' });
  if (G.flags.bancada5) { obj('banco', 18, 15, 1, 1, { passa: true }); obj('banco', 26, 15, 1, 1, { passa: true }); }
  if (P.palicada) { for (let x = 3; x <= 31; x++) { if (x < 20 || x > 24) { obj('estaca', x, 3, 1, 1); obj('estaca', x, 27, 1, 1); } } for (let y = 4; y <= 26; y++) { obj('estaca', 3, y, 1, 1); if (y < 14 || y > 16) obj('estaca', 31, y, 1, 1); } obj('portao', 20, 27, 5, 1, { nome: 'Portão', passa: true }); }
  else obj('portao', 21, 28, 3, 1, { nome: 'Saída do vale', passa: true });
  if (typeof vmExtraObjs === 'function') vmExtraObjs(obj, set, T);
  VMG.objs = O;
  // sólidos
  const Sd = []; for (let y = 0; y < VMH; y++) { Sd.push([]); for (let x = 0; x < VMW; x++) { const k = T[y][x]; Sd[y].push(k === 'arv' || k === 'agua'); } }
  for (const o of O) { if (o.passa) continue; for (let y = o.y; y < o.y + o.h; y++) for (let x = o.x; x < o.x + o.w; x++) if (Sd[y]) Sd[y][x] = true; }
  if (Sd[28]) for (let x = 21; x <= 23; x++) Sd[28][x] = false;
  VMG.solido = Sd;
  VMG.chao = null; VMG.sig = vmAssinatura();
}
const vmLivre = (x, y) => x >= 0 && y >= 0 && x < VMW && y < VMH && !VMG.solido[y][x];

// ---------- o chão pré-desenhado ----------
function vmChao() {
  if (VMG.chao) return VMG.chao;
  const c = mk(VMW * 16, VMH * 16), x = c.getContext('2d');
  const G0 = ramp('#5a9a4a'), Tr = ramp('#a88a5a'), Pr = ramp('#b8a07a'), Ho = ramp('#6a4a2a');
  // v19 (travamentos): os pixels do chão vão direto num ImageData (antes eram ~430 mil fillRect: ~0,3 s travado ao entrar no vale)
  const ID = x.createImageData(c.width, c.height), D = ID.data, RGB = {}, rgb = h => RGB[h] || (RGB[h] = [parseInt(h.substr(1, 2), 16), parseInt(h.substr(3, 2), 16), parseInt(h.substr(5, 2), 16)]);
  // v19b: cada tipo de chão tem 8 variações de 16x16 prontas (antes: hash por pixel, ~0,1 s; num celular lento, quase 1 s
  // travado depois de cada missão ou estudo da oficina, que reconstroem o vale)
  const VAR = {}, varTile = (k, v) => { const kk = k + v; if (VAR[kk]) return VAR[kk]; const A = new Uint8ClampedArray(16 * 16 * 4), ox = v * 16 + 400, oy = v * 32 + 400;
    for (let py = 0; py < 16; py++) for (let px = 0; px < 16; px++) { const n = (hash(ox + px, oy + py, 3) % 9) - 4; let col;
      if (k === 'agua' || k === 'ponte') col = '#2a6a9a';
      else if (k === 'terra') col = Tr[2 + (n > 2 ? 1 : n < -2 ? -1 : 0)];
      else if (k === 'praca') col = ((px + (Math.floor(py / 4) % 2) * 4) % 8 === 0 || py % 4 === 0) ? Pr[1] : Pr[2 + (n > 3 ? 1 : 0)];
      else if (k === 'horta') col = py % 4 === 0 ? Ho[3] : Ho[2];
      else col = G0[2 + (n > 2 ? 1 : n < -3 ? -1 : 0)];
      const q = rgb(col), o = (py * 16 + px) * 4; A[o] = q[0]; A[o + 1] = q[1]; A[o + 2] = q[2]; A[o + 3] = 255; }
    return VAR[kk] = A; };
  for (let ty = 0; ty < VMH; ty++) for (let tx = 0; tx < VMW; tx++) {
    const k = vmTile(tx, ty), A = varTile(k === 'ponte' ? 'agua' : (['agua', 'terra', 'praca', 'horta'].includes(k) ? k : 'grama'), hash(tx, ty, 11) % 8);
    for (let py = 0; py < 16; py++) D.set(A.subarray(py * 64, py * 64 + 64), ((ty * 16 + py) * c.width + tx * 16) * 4);
  }
  x.putImageData(ID, 0, 0);
  for (let ty = 0; ty < VMH; ty++) for (let tx = 0; tx < VMW; tx++) {
    const k = vmTile(tx, ty), ox = tx * 16, oy = ty * 16;
    if (k === 'grama' || k === 'arv') { for (let i = 0; i < 3; i++) { const a = hash(tx, ty, 20 + i); x.fillStyle = a % 5 === 0 ? '#e8e070' : a % 7 === 0 ? '#e88aa8' : '#7aba5a'; x.fillRect(ox + a % 15, oy + (a >> 4) % 15, 1, a % 5 === 0 || a % 7 === 0 ? 1 : 2); } }
    if (k === 'horta') for (let i = 0; i < 4; i++) { x.fillStyle = '#6aba4a'; x.fillRect(ox + 2 + i * 4, oy + 6, 2, 3); x.fillStyle = '#e8a040'; if (hash(tx, ty, i) % 3 === 0) x.fillRect(ox + 2 + i * 4, oy + 9, 2, 2); }
    if (k === 'agua') { const L = vmTile(tx - 1, ty), R = vmTile(tx + 1, ty); x.fillStyle = '#c8b888'; if (L !== 'agua' && L !== 'ponte') x.fillRect(ox, oy, 2, 16); if (R !== 'agua' && R !== 'ponte') x.fillRect(ox + 14, oy, 2, 16); }
    if (k === 'ponte') { for (let i = 0; i < 16; i += 3) { x.fillStyle = i % 6 ? '#8a6a3a' : '#7a5a2a'; x.fillRect(ox, oy + i, 16, 2); } x.fillStyle = '#5a3a1a'; x.fillRect(ox, oy, 16, 1); x.fillRect(ox, oy + 15, 16, 1); }
  }
  return VMG.chao = c;
}

// ---------- arte dos prédios e coisas (cacheada) ----------
function vmArt(o, noite) {
  const k = 'vm_' + o.k + (o.v || 0) + (noite ? 'n' : ''); if (A3[k]) return A3[k];
  const w = o.w * 16, hh = { barracao: 34, tenda: 22, cozinha: 30, forja: 30, torre: 56, relogio: 54, casa: 22, barraca: 12 }[o.k] || 0, h = o.h * 16 + hh;
  const c = mk(w, h), x = c.getContext('2d'), base = h - o.h * 16;
  const parede = (cor, y0, y1) => { x.fillStyle = cor; x.fillRect(2, y0, w - 4, y1 - y0); for (let yy = y0 + 4; yy < y1; yy += 5) { x.fillStyle = 'rgba(0,0,0,0.15)'; x.fillRect(2, yy, w - 4, 1); } };
  const janela = (jx, jy) => { x.fillStyle = '#2a1a10'; x.fillRect(jx - 1, jy - 1, 8, 8); x.fillStyle = noite ? '#ffd070' : '#8ab8d8'; x.fillRect(jx, jy, 6, 6); x.fillStyle = '#2a1a10'; x.fillRect(jx + 3, jy, 1, 6); x.fillRect(jx, jy + 3, 6, 1); };
  const telhado = (cor, y0, y1, palha) => { x.fillStyle = cor; x.beginPath(); x.moveTo(-2, y1); x.lineTo(w / 2, y0); x.lineTo(w + 2, y1); x.fill(); x.fillStyle = 'rgba(0,0,0,0.2)'; for (let i = 0; i < 6; i++) { x.fillRect(4 + i * (w - 8) / 6, y1 - 3 - (i % 2), (w - 8) / 6 - 2, 1); } if (palha) for (let i = 0; i < w; i += 3) { x.fillStyle = 'rgba(255,230,150,0.2)'; x.fillRect(i, y1 - 2, 1, 2); } };
  const porta = (px, py) => { x.fillStyle = '#3a2210'; x.fillRect(px, py, 10, 14); x.fillStyle = '#5a3a1a'; x.fillRect(px + 1, py + 1, 8, 13); x.fillStyle = '#e8c070'; x.fillRect(px + 7, py + 7, 1, 1); };
  if (o.k === 'barracao') { parede('#8a6040', 26, h); telhado('#7a5a2a', 0, 30, true); janela(10, base + 14); janela(w - 18, base + 14); porta((o.porta[0] - o.x) * 16 + 3, h - 14); x.fillStyle = '#5a4a40'; x.fillRect(w - 22, 2, 6, 14); }
  else if (o.k === 'tenda') { x.fillStyle = '#c8b890'; x.beginPath(); x.moveTo(0, h); x.lineTo(w / 2, 4); x.lineTo(w, h); x.fill(); x.fillStyle = '#a89870'; x.beginPath(); x.moveTo(w / 2, 4); x.lineTo(w, h); x.lineTo(w / 2 + 6, h); x.fill(); x.fillStyle = '#2a2a5a'; x.fillRect(w / 2 - 6, h - 16, 12, 16); x.fillStyle = '#e8d070'; x.fillRect(w / 2 - 1, 0, 2, 6); x.fillStyle = '#4a6aba'; x.fillRect(w / 2 + 1, 0, 8, 5); x.fillStyle = '#ffe870'; x.fillRect(w / 2 + 4, 2, 2, 1); for (let i = 0; i < 4; i++) { x.fillStyle = ['#8a2a2a', '#2a5a8a', '#2a7a3a', '#8a6a2a'][i]; x.fillRect(4 + i * 4, h - 7, 3, 7); } }
  else if (o.k === 'cozinha') { parede('#a89888', 24, h); telhado('#8a3a2a', 0, 28); janela(8, base + 12); porta((o.porta[0] - o.x) * 16 + 3, h - 14); x.fillStyle = '#6a6a72'; x.fillRect(w - 16, 0, 8, 18); x.fillStyle = '#3a3a42'; x.fillRect(w - 26, h - 16, 14, 12); x.fillStyle = noite ? '#ff8a30' : '#c85a20'; x.fillRect(w - 23, h - 11, 8, 5); }
  else if (o.k === 'forja') { parede('#8a4a3a', 22, h); for (let yy = 22; yy < h; yy += 4) for (let xx = (yy / 4 % 2) * 4; xx < w; xx += 8) { x.fillStyle = 'rgba(0,0,0,0.2)'; x.fillRect(xx, yy, 1, 4); } telhado('#4a3a3a', 0, 26); x.fillStyle = '#5a3a2a'; x.fillRect(6, 0, 10, 24); x.fillStyle = '#1a1010'; x.fillRect(w / 2 - 8, h - 20, 22, 20); x.fillStyle = '#ff7a30'; x.fillRect(w / 2 - 5, h - 10, 16, 6); }
  else if (o.k === 'torre') { x.fillStyle = '#6a4a2a'; x.fillRect(4, 16, 4, h - 16); x.fillRect(w - 8, 16, 4, h - 16); for (let yy = 22; yy < h; yy += 12) { x.strokeStyle = '#5a3a1a'; x.beginPath(); x.moveTo(6, yy); x.lineTo(w - 6, yy + 10); x.moveTo(w - 6, yy); x.lineTo(6, yy + 10); x.stroke(); } x.fillStyle = '#8a6a3a'; x.fillRect(0, 12, w, 8); telhado('#7a3a2a', 0, 14); x.fillStyle = noite ? '#ffd070' : '#c8a060'; x.fillRect(w / 2 - 2, 14, 4, 4); }
  else if (o.k === 'relogio') { x.fillStyle = '#8a7a6a'; x.fillRect(6, 16, w - 12, h - 16); for (let yy = 20; yy < h; yy += 5) { x.fillStyle = 'rgba(0,0,0,0.15)'; x.fillRect(6, yy, w - 12, 1); } x.fillStyle = '#5a3a2a'; x.beginPath(); x.moveTo(2, 18); x.lineTo(w / 2, 0); x.lineTo(w - 2, 18); x.fill(); x.fillStyle = '#f0e8d0'; x.beginPath(); x.arc(w / 2, 28, 7, 0, 7); x.fill(); x.strokeStyle = '#3a2a1a'; x.beginPath(); x.arc(w / 2, 28, 7, 0, 7); x.stroke(); }
  else if (o.k === 'casa') { const cores = ['#c8a070', '#b88a6a', '#d0b890', '#a88a70', '#c09878', '#b8a080']; parede(cores[(o.v || 0) % 6], 18, h); telhado(['#8a3a2a', '#6a4a3a', '#7a2a2a', '#5a5a3a', '#8a4a2a', '#6a3a3a'][o.v % 6], 0, 22); janela(w - 16, base + 8); porta(6, h - 14); if (o.v % 2) { x.fillStyle = '#e870a0'; x.fillRect(w - 18, base + 16, 10, 2); } }
  else if (o.k === 'barraca') { const cor = ['#b8a070', '#a8b080', '#b89878'][(o.v || 0) % 3]; x.fillStyle = cor; x.beginPath(); x.moveTo(0, h); x.lineTo(w / 2, 2); x.lineTo(w, h); x.fill(); x.fillStyle = 'rgba(0,0,0,0.25)'; x.beginPath(); x.moveTo(w / 2, 2); x.lineTo(w, h); x.lineTo(w / 2 + 4, h); x.fill(); x.fillStyle = '#2a1a10'; x.fillRect(w / 2 - 4, h - 10, 8, 10); }
  else if (o.k === 'ninho') { x.fillStyle = '#6a6a76'; x.beginPath(); x.ellipse(w / 2, h / 2 + 4, w / 2, h / 2 - 2, 0, 0, 7); x.fill(); x.fillStyle = '#d8b860'; x.beginPath(); x.ellipse(w / 2, h / 2 + 3, w / 2 - 6, h / 2 - 7, 0, 0, 7); x.fill(); for (let i = 0; i < 8; i++) { x.fillStyle = '#8a8a96'; x.fillRect(4 + i * 5, h / 2 - 4 + (i % 2) * 14, 5, 4); } }
  else if (o.k === 'ninhoP') { x.fillStyle = '#a8804a'; x.beginPath(); x.ellipse(w / 2, h / 2 + 2, w / 2 - 2, h / 2 - 2, 0, 0, 7); x.fill(); x.fillStyle = '#e8d090'; x.fillRect(6, 4, w - 12, 4); }
  else if (o.k === 'mesa') { x.fillStyle = '#7a5a3a'; x.fillRect(0, 4, w, 8); x.fillStyle = '#5a3a1a'; x.fillRect(2, 12, 2, 4); x.fillRect(w - 4, 12, 2, 4); for (let i = 0; i < 4; i++) { x.fillStyle = '#e8e0d0'; x.fillRect(6 + i * 18, 5, 5, 3); } }
  else if (o.k === 'poco') { x.fillStyle = '#7a7a86'; x.fillRect(1, 8, 14, 8); x.fillStyle = '#1a2a3a'; x.fillRect(3, 9, 10, 3); x.fillStyle = '#5a3a1a'; x.fillRect(1, 0, 2, 9); x.fillRect(13, 0, 2, 9); x.fillRect(0, 0, 16, 2); }
  else if (o.k === 'quadro' || o.k === 'obras' || o.k === 'placa') { x.fillStyle = '#5a3a1a'; x.fillRect(7, 6, 2, 10); x.fillStyle = o.k === 'obras' ? '#8a8a6a' : '#9a7a4a'; x.fillRect(1, 1, 14, 9); x.fillStyle = 'rgba(255,255,255,0.6)'; for (let i = 0; i < 3; i++) x.fillRect(3, 3 + i * 2, o.k === 'placa' ? 10 : 4 + (i * 3) % 7, 1); if (o.k === 'obras') { x.fillStyle = '#c8c8d0'; x.fillRect(10, 3, 4, 2); } }
  else if (o.k === 'banco') { x.fillStyle = '#7a5a3a'; x.fillRect(1, 8, 14, 3); x.fillStyle = '#5a3a1a'; x.fillRect(2, 11, 2, 3); x.fillRect(12, 11, 2, 3); }
  else if (o.k === 'estaca') { x.fillStyle = '#7a5a32'; x.fillRect(5, 2, 6, 14); x.fillStyle = '#9a7a4a'; x.beginPath(); x.moveTo(5, 2); x.lineTo(8, -2); x.lineTo(11, 2); x.fill(); x.fillStyle = '#5a3a1a'; x.fillRect(5, 10, 6, 1); }
  else if (o.k === 'portao') { if (vila3().pred.palicada) { x.fillStyle = '#6a4a2a'; x.fillRect(0, 0, 6, 16); x.fillRect(w - 6, 0, 6, 16); x.fillRect(0, 0, w, 3); } }
  else if (o.k === 'lampiao') { x.fillStyle = '#3a3a44'; x.fillRect(7, 2, 2, 14); x.fillStyle = '#2a2a34'; x.fillRect(5, 0, 6, 5); x.fillStyle = noite ? '#ffd070' : '#8a8a70'; x.fillRect(6, 1, 4, 3); }
  else if (o.k === 'varal') { x.fillStyle = '#5a3a1a'; x.fillRect(0, 0, 2, 16); x.fillRect(w - 2, 0, 2, 16); x.strokeStyle = '#d8d8d0'; x.beginPath(); x.moveTo(1, 3); x.quadraticCurveTo(w / 2, 7, w - 1, 3); x.stroke(); }
  return A3[k] = c;
}
function vmArvore(v) { return memo3('vmArv' + v, () => { const P = new Pix(22, 30), C = ramp(['#3a7a3a', '#4a8a3a', '#2e6a3a'][v]); P.rect(10, 20, 3, 10, '#5a3a1a'); P.ball(11, 12, 10, 10, C, { amb: 0.45 }); P.ball(7, 9, 5, 5, C); P.ball(15, 8, 5, 5, C); for (let i = 0; i < 4; i++) P.p(5 + i * 4, 6 + (i % 2) * 6, C[4]); return P.outline().canvas(); }); }

// ---------- gente: moradores desenhados aqui (aldeões, Afonso, Zélia, o menino) ----------
function pessoa3(semente, f, dir, tipo) {
  const k = 'pes' + semente + (f % 2) + dir + (tipo || ''); if (A3[k]) return A3[k];
  const P = new Pix(14, 24), b = f % 2, h = hash(semente, 3, 7);
  const pele = ['#f0c8a0', '#d8a878', '#a8784a', '#7a5030', '#e8b890'][h % 5], roupa = ['#7a4a8a', '#3a6a9a', '#8a5a2a', '#4a7a4a', '#9a3a3a', '#6a6a7a', '#b88a3a'][(h >> 3) % 7], cabelo = ['#2a1a10', '#5a3a1a', '#a87a3a', '#d8d0c0', '#1a1a20'][(h >> 6) % 5];
  const mini = tipo === 'menino';
  const y0 = mini ? 6 : 0;
  P.rect(4, 19 + (b && dir !== 'f' ? 0 : 0), 2, 5 - (b ? 1 : 0), '#3a2a2a'); P.rect(8, 19, 2, 5 - (b ? 0 : 1), '#3a2a2a');
  P.rect(3, 10 + y0, 8, 10 - y0, tipo === 'afonso' ? '#e8e8e0' : roupa); if (tipo === 'afonso') P.rect(4, 12 + y0, 6, 7, '#c8c8c0');
  if (tipo === 'zelia') { P.rect(2, 17, 10, 4, roupa); }
  P.rect(2, 11 + y0, 1, 6, pele); P.rect(11, 11 + y0, 1, 6, pele);
  P.ball(7, 6 + y0, 4, 4, ramp(pele)); P.rect(3, 2 + y0, 8, 3, cabelo);
  if (tipo === 'zelia') { P.rect(2, 1, 10, 4, '#c84a5a'); P.p(11, 5, '#c84a5a'); }
  if (tipo === 'afonso') { P.rect(4, -1 + 1, 6, 3, '#f4f4f0'); }
  if (dir === 'f') { P.p(5, 6 + y0, '#1a1a1a'); P.p(8, 6 + y0, '#1a1a1a'); } else if (dir === 'l') { P.p(4, 6 + y0, '#1a1a1a'); P.rect(3, 3 + y0, 2, 5, cabelo); } else if (dir === 'c') { P.rect(3, 2 + y0, 8, 6, cabelo); }
  if (mini) { P.rect(11, 8, 1, 9, '#a87a4a'); P.rect(10, 7, 3, 2, '#c89a6a'); }
  return A3[k] = P.outline().canvas();
}
function galinha3(f, esq) { const k = 'gal' + (f % 2); const c = A3[k] || (A3[k] = (() => { const P = new Pix(10, 9), b = f % 2; P.ball(5, 5, 4, 3, ramp('#f0ece0')); P.ball(7, 2 + b, 2, 2, ramp('#f0ece0')); P.p(9, 2 + b, '#e8a040'); P.p(7, 0 + b, '#d83a3a'); P.p(8, 2 + b, '#1a1a1a'); P.rect(4, 8, 1, 1, '#e8a040'); P.rect(6, 8, 1, 1, '#e8a040'); return P.outline().canvas(); })()); return c; }

// ---------- quem mora e o que faz (rotina por hora) ----------
// lugares (tiles)
const VMLUG = {
  fogo: [[21, 14], [23, 14], [20, 16], [24, 16], [22, 17], [21, 16]], praca: [[19, 15], [25, 15], [22, 13], [20, 14], [24, 14], [22, 18]],
  forja: [[29, 22], [30, 22], [28, 22]], cozinha: [[11, 20], [12, 21], [10, 21]], rio: [[36, 10], [36, 12], [32, 18], [36, 20]], horta: [[38, 19], [40, 21], [41, 23], [39, 23]],
  tenda: [[10, 10], [12, 10], [8, 10]], barracao: [[21, 11], [19, 11], [23, 11]], portao: [[22, 26], [21, 25], [23, 25]], ponte: [[31, 15], [37, 15]], varal: [[38, 10], [39, 10]]
};
function vmCasa(i) { const L = VMG.casas; return L[i % L.length] || [21, 11]; }
function vmAgenda(n) {   // devolve [lugar, sumir?, atividade] para a hora atual
  if (n.def) {
    if (n.k === 'tonico' && G.flags.buscaTonico5 && !G.flags.tonico5) return ['esconde', false, 'sentado'];
    const [lug, at] = n.def.rot(H5()); return [lug, lug === 'casa' || lug === 'telhado', at];
  }
  const h = ((hora3() % 1440) + 1440) % 1440 / 60, P = vila3().pred || {};
  const noite = h >= 22 || h < 6, tarde = h >= 18 && h < 22;
  switch (n.k) {
    case 'lume': return noite ? ['barracao', true] : tarde ? ['fogo'] : h < 12 ? ['rio'] : ['horta'];
    case 'rita': return noite ? ['barracao', true] : tarde ? ['fogo'] : P.forja ? ['forja'] : ['praca'];
    case 'tiago': return noite ? ['portao'] : tarde ? ['fogo'] : ['portao'];
    case 'otavio': return noite ? ['tenda', true] : tarde ? ['praca'] : ['tenda'];
    case 'afonso': return noite ? ['cozinha', true] : h < 13 ? ['cozinha'] : tarde ? ['fogo'] : ['praca'];
    case 'zelia': return noite ? ['casa', true] : h < 12 ? ['rio'] : h < 18 ? ['varal'] : ['fogo'];
    case 'menino': return noite ? ['casa', true] : ['qualquer'];
    case 'sabre': return noite ? ['portao'] : ['portao'];
    case 'amp': return noite ? ['barracao'] : h < 9 ? ['praca'] : ['qualquer'];
    case 'aldeao': return noite ? ['casa', true] : tarde ? ['fogo'] : ['qualquer'];
    case 'galinha': return ['qualquer'];
    case 'filhote': return ['segue'];
  }
  return ['praca'];
}
function vmMontarNPCs() {
  const L = [], add = (k, o) => L.push(Object.assign({ k, x: 0, y: 0, dir: [0, 1], cam: [], espera: ri5(30, 120), sumiu: false, f: 0 }, o));
  add('lume', { nome: 'Lume', conv: 'lume' });
  add('rita', { nome: 'Rita', conv: 'rita' });
  if (G.grupo3.some(m => m.id === 'tiago')) add('tiago', { nome: 'Tiago', conv: 'tiago' });
  if (!G.flags.c2Fim3 || G.flags.c3Init3) add('otavio', { nome: 'Otávio', conv: 'otavio' });
  if (typeof MORADORES3 !== 'undefined') for (const D of MORADORES3) if (!D.cond || D.cond()) add(D.k, { nome: D.nome, def: D, casa: D.casa });
  if (G.flags.sabreFica3) add('sabre', { nome: 'Sabre', conv: 'sabre' });
  if (G.flags.c5Fim3) add('amp', { nome: G.flags.nomeAmp3 || 'A Ampulheta', conv: 'amp' });
  if (filhote3()) add('filhote', { nome: filhote3().nome });
  const nAld = (G.flags.faseVila3 || 1) >= 2 ? 3 : (G.flags.c3Fim3 ? 1 : 0); for (let i = 0; i < nAld; i++) add('aldeao', { nome: 'Visitante de Auren', semente: 11 + i * 7, casa: i + 3 });
  for (let i = 0; i < 3; i++) add('galinha', { nome: 'Galinha', semente: i });
  for (const n of L) { const [lug, some] = vmAgenda(n); const [tx, ty] = vmLugarTile(n, lug); n.x = tx * 16 + 8; n.y = ty * 16 + 12; n.sumiu = !!some; n.lug = lug; }
  VM.npcs = L;
}
function vmLugarTile(n, lug) {
  if (lug === 'casa') return vmCasa(n.casa || 0);
  if (lug === 'esconde') return vila3().pred.ninho ? vmPerto(28, 10) : vmPerto(30, 9);
  if (lug === 'qualquer') { for (let i = 0; i < 30; i++) { const x = ri5(5, 42), y = ri5(5, 26); if (vmLivre(x, y) && vmTile(x, y) !== 'ponte') return [x, y]; } return [22, 15]; }
  if (lug === 'segue') return [Math.floor(VM.px / 16), Math.floor(VM.py / 16)];
  const A = VMLUG[lug] || VMLUG.praca; const p = A[(hash(n.semente || n.k.length, FRAME >> 9, 3) + (n.k.charCodeAt(0) || 0)) % A.length]; return vmLivre(p[0], p[1]) ? p : vmPerto(p[0], p[1]);
}
function vmPerto(x, y) { for (let r = 1; r < 6; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) if (vmLivre(x + dx, y + dy)) return [x + dx, y + dy]; return [22, 15]; }
function vmCaminho(x0, y0, x1, y1) {   // BFS na grade (46x30 é pequeno)
  if (!vmLivre(x1, y1)) [x1, y1] = vmPerto(x1, y1);
  const key = (x, y) => y * VMW + x, prev = new Map([[key(x0, y0), -1]]), Q = [[x0, y0]];
  while (Q.length) { const [x, y] = Q.shift(); if (x === x1 && y === y1) break; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const a = x + dx, b = y + dy, kk = key(a, b); if (!prev.has(kk) && vmLivre(a, b)) { prev.set(kk, key(x, y)); Q.push([a, b]); } } }
  if (!prev.has(key(x1, y1))) return [];
  const out = []; let k = key(x1, y1); while (k !== -1 && k !== key(x0, y0)) { out.unshift([k % VMW, Math.floor(k / VMW)]); k = prev.get(k); }
  return out;
}
function vmAtualizaNPC(n) {
  if (VM.tk % 60 === (n.k.length * 7) % 60) {   // revê a agenda
    const [lug, some, at] = vmAgenda(n); n.ativ = at;
    if (lug !== n.lug || (lug === 'segue')) { n.lug = lug; n.alvoSome = !!some; if (lug !== 'segue') { const [tx, ty] = vmLugarTile(n, lug); n.cam = vmCaminho(Math.floor(n.x / 16), Math.floor(n.y / 16), tx, ty); if (n.sumiu && !some) n.sumiu = false; } }
  }
  if (n.k === 'filhote') {   // segue você de perto; quando você para, ele fareja em volta
    const dx = VM.px - n.x, dy = VM.py - n.y, d = Math.hypot(dx, dy);
    if (d > 22) { const v = Math.min(1.5, 0.4 + d / 60); n.x += dx / d * v; n.y += dy / d * v; n.anda = true; n.dir = Math.abs(dx) > Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)]; }
    else { n.anda = false; if (--n.espera <= 0) { n.espera = ri5(60, 200); n.dir = [[1, 0], [-1, 0], [0, 1]][ri5(0, 2)]; } }
    n.f++; return;
  }
  if (n.cam.length) {
    const [tx, ty] = n.cam[0], gx = tx * 16 + 8, gy = ty * 16 + 12, dx = gx - n.x, dy = gy - n.y, v = n.k === 'menino' ? 0.9 : n.k === 'galinha' ? 0.45 : 0.6;
    if (Math.abs(dx) + Math.abs(dy) <= v) { n.x = gx; n.y = gy; n.cam.shift(); if (!n.cam.length && n.alvoSome) n.sumiu = true; }
    else { n.x += Math.sign(dx) * Math.min(v, Math.abs(dx)); n.y += Math.sign(dy) * Math.min(v, Math.abs(dy)); n.dir = Math.abs(dx) > Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)]; }
    n.anda = true; n.f++;
  } else {
    n.anda = false;
    if (n.def && n.lug === 'lampioes' && --n.espera <= 0) { n.espera = 40; n.lampI = ((n.lampI || 0) + 1) % VMLUG.lampioes.length; const [tx, ty] = VMLUG.lampioes[n.lampI]; n.cam = vmCaminho(Math.floor(n.x / 16), Math.floor(n.y / 16), tx, ty); }
    else if (n.def && n.ativ && n.ativ !== 'correr' && n.lug !== 'qualquer') { if (--n.espera <= 0) { n.espera = ri5(200, 500); if (n.ativ === 'sentado' || n.ativ === 'contar') n.dir = [0, 1]; } }
    else if (--n.espera <= 0 && !n.sumiu) {   // vida: dá uma voltinha perto de onde está
      n.espera = ri5(120, 360);
      const lugarVolta = n.lug === 'qualquer' ? 'qualquer' : n.lug;
      const [tx, ty] = lugarVolta === 'qualquer' ? vmLugarTile(n, 'qualquer') : vmPerto(Math.floor(n.x / 16) + ri5(-2, 2), Math.floor(n.y / 16) + ri5(-1, 1));
      n.cam = vmCaminho(Math.floor(n.x / 16), Math.floor(n.y / 16), tx, ty).slice(0, n.lug === 'qualquer' ? 40 : 5);
      if (!n.cam.length) n.dir = [[1, 0], [-1, 0], [0, 1], [0, -1]][ri5(0, 3)];
    }
  }
}
function vmSprNPC(n, t) {
  if (n.def && n.def.spr) return n.def.spr(n, t);
  if (n.def) { const d0 = n.dir[1] < 0 && !n.dir[0] ? 'c' : n.dir[1] > 0 && !n.dir[0] ? 'f' : 'l'; return pessoa5(n.def, n.anda ? Math.floor(t / 9) : (['martelar', 'treinar', 'acender'].includes(n.ativ) ? Math.floor(t / 10) : 0), d0, n.anda ? '' : n.ativ); }
  const pu = { dir: n.dir, andando: n.anda, st: {}, lado: 'p' }, d = n.dir[1] < 0 && !n.dir[0] ? 'c' : n.dir[1] > 0 && !n.dir[0] ? 'f' : 'l';
  switch (n.k) {
    case 'lume': return meia(sprLume3(t, '', pu));
    case 'rita': return meia(sprRita3(n.anda ? t : 0));
    case 'tiago': return meia(sprTiago3(n.anda ? t : 0));
    case 'otavio': return meia(otavioArt(n.anda ? Math.floor(t / 10) : 0));
    case 'sabre': return meia(sabreArt(Math.floor(t / 20), ''));
    case 'amp': return meia(ampulhetaArt(Math.floor(t / 16), '', true));
    case 'filhote': { const m = filhote3(); return meia(filhoteArt3(Math.floor(t / (n.anda ? 6 : 14)), elF3(), '', m && m.lv >= 12 ? 2 : 1)); }
    case 'galinha': return galinha3(n.anda ? Math.floor(t / 8) : 0);
    case 'afonso': case 'zelia': case 'menino': return pessoa3(n.k.length * 31, n.anda ? Math.floor(t / 10) : 0, d, n.k);
    default: return pessoa3(n.semente || 1, n.anda ? Math.floor(t / 10) : 0, d, '');
  }
}

// ---------- falas dos moradores (a fama do baú, o que aconteceu) ----------
function vmFalaMorador(n) {
  const F = G.flags, nf = (filhote3() || {}).nome, L = [
    'Eu vim de Auren por causa da balada do baú. Não tem três metros. Mas eu fiquei.',
    'Aqui ninguém pede pra gente esquecer nada. Só pra trazer lenha.',
    'O senhor é o baú? O DE VERDADE? — Desculpa. Minha filha mandou perguntar.',
    'Ontem eu sonhei que o vale tinha muro de pedra e torre de sino. Acordei e fui buscar pedra.',
    'Dizem que a Coroa tem cartaz com o seu nome. Aqui a gente usa o cartaz pra acender o fogão.',
    'A Dona Zélia lava a minha roupa e eu conserto o telhado dela. Isso aqui é melhor que dinheiro.'];
  if (nf) L.push(nf + ' comeu as minhas cenouras. Todas. Eu não estou bravo. Ele me olhou com aquela cara.', 'Quando ' + nf + ' espirra perto da fogueira ela acende sozinha. Economiza fósforo.');
  if (F.c5Fim3) L.push('O mordomo me corrigiu a hora do almoço. Eu almoçava "quando dava fome". Agora é meio-dia e um quarto.', 'Ele disse que o meu relógio de bolso estava "atrasado em quarenta anos". Era do meu avô.');
  if (F.c3Fim3) L.push('Tem bonequinho seu na feira de Auren. Eu comprei um. Não conta pra ninguém.');
  if (F.c5Lobo3) L.push('É verdade que o senhor mordeu um PILAR? — Eu vou contar isso pros meus netos. Eu não tenho neto. Vou ter.');
  return L[(n.semente + (F['vmfala' + n.semente] = (F['vmfala' + n.semente] || 0) + 1)) % L.length];
}
async function vmFalar(n) {
  n.dir = [Math.sign(VM.px - n.x) || 0, Math.abs(VM.px - n.x) > Math.abs(VM.py - n.y) ? 0 : Math.sign(VM.py - n.y)]; if (n.dir[0]) n.dir[1] = 0;
  if (n.k === 'galinha') { sfx('blip', 1400); await say('* Có.'); return; }
  if (n.k === 'filhote') { const X = (typeof SEDE_SUB3 !== 'undefined' && SEDE_SUB3.filhoteV) || SEDE_EXTRA3.find(q => q.k === 'filhoteV'); if (X) await X.run(); return; }
  if (n.k === 'menino') { await say(['Eu tô treinando pra ser baú quando crescer. Já sei abrir a boca.', 'A galinha preta é minha amiga. As outras não sabem disso.', 'Quando eu crescer eu vou ter um dragão também. Ou uma galinha grande.'][(G.flags.vmMen = (G.flags.vmMen || 0) + 1) % 3], 'menino'); return; }
  if (n.k === 'aldeao') { await say(vmFalaMorador(n)); return; }
  if (n.def) {
    if (n.k === 'tonico' && G.flags.buscaTonico5 && !G.flags.tonico5) { await say('Shhh! O ' + ((filhote3() || {}).nome || 'dragão') + ' tá dormindo e eu tô de GUARDA. — A mãe tá brava? ...A mãe tá brava.', 'tonico'); G.flags.tonico5 = true; G.flags.buscaTonico5 = false; const Pd = PEDIDO5.marieta; await say(Pd.fim, 'marieta'); const pr = Pd.premio(); if (pr) await say('[' + pr + ']', 'sis'); salvar3(); return; }
    if (n.k === 'quirino' && n.ativ === 'contar') { const r = await escolhaD20('* O Vô Quirino bate a bengala no chão: "Senta, menino. Qual vai ser?"', [{ curto: 'Ouvir uma história', txt: 'Sentar perto do fogo.' }, { curto: 'Só conversar', txt: 'Dois dedos de prosa.' }], 'n'); if (r.i === 0) { await quirinoConta5(); return; } }
    await say(falaMorador5(n.k), n.k);
    if (typeof PEDIDO5 !== 'undefined' && PEDIDO5[n.k] && !G.flags[PEDIDO5[n.k].flag]) await pedido5(n.k);
    return;
  }
  if (n.conv) { try { await conversar3(n.conv); } catch (e) { await say('...'); } }
}

// ---------- interações com coisas ----------
function vmAlvo() {   // o que está na frente
  const fx = VM.px + VM.dir[0] * 12, fy = VM.py - 4 + VM.dir[1] * 12;
  let best = null, bd = 18;
  for (const n of VM.npcs) { if (n.sumiu) continue; const d = Math.hypot(n.x - fx, n.y - 6 - fy); if (d < bd) { bd = d; best = { tipo: 'npc', n, nome: n.nome }; } }
  if (best) return best;
  for (const alc of [6, 14, 22]) {
    const tx = Math.floor((VM.px + VM.dir[0] * alc) / 16), ty = Math.floor((VM.py - 3 + VM.dir[1] * alc) / 16);
    for (const o of VMG.objs) { if (!o.nome) continue; const porta = o.porta && o.porta[0] === tx && o.porta[1] === ty; const dentro = tx >= o.x && tx < o.x + o.w && ty >= o.y && ty < o.y + o.h + (o.k === 'portao' ? 1 : 0); if (porta || dentro) return { tipo: 'obj', o, nome: o.nome }; }
  }
  return null;
}
async function vmUsar(o) {
  const hist = proximaHistoria3();
  switch (o.k) {
    case 'quadro':
      if (hist) { const r = await escolhaD20('* No quadro de avisos, um papel novo: "' + hist.nm + '". ' + (hist.d || ''), [{ curto: 'Seguir a história', txt: 'Ir agora.' }, { curto: 'Depois', txt: 'Ainda não.' }], 'n'); if (r.i === 0) return vmHistoria(hist); }
      else await say('* O quadro só tem um bilhete: "' + metaTxt3() + '"');
      return;
    case 'obras': await construir3(); return 'mudou';
    case 'portao': await escolherExpedicao3(); return 'saiu';
    case 'barracao': {
      const ops = [{ label: 'Descansar', d: 'Dormir até de manhã.' }, { label: 'Grupo e equipamento', d: 'Trocar equipamento.' }, { label: 'Formação e criaturas', d: 'Quem sai com o baú; o filhote; Batizar.' }, { label: 'Salvar', d: 'Guardar o jogo.' }];
      const i = await list({ x: -OXW() + Math.max(6, (W - 170) / 2), y: 70, w: 170, title: 'Barracão', items: ops, desc: n => ops[n] && ops[n].d, descY: 200 });
      if (i === 0) { await descansar3(); return 'saiu'; } if (i === 1) await telaEquip3(); if (i === 2) { const X = SEDE_EXTRA3.find(q => q.k === 'grupoC'); if (X) await X.run(); } if (i === 3) { salvar3(); sfx('item'); await say('* Salvo. ' + nomeVila3() + ', ' + horaFmt3() + '.'); }
      return;
    }
    case 'ninho': case 'ninhoP': { if (temOvo3()) { const X = SEDE_EXTRA3.find(q => q.k === 'ovo'); if (X) await X.run(); return; } const X = SEDE_EXTRA3.find(q => q.k === 'grupoC'); if (X) await X.run(); else await say('* Palha morna e cheiro de pedra quente.'); return; }
    case 'tenda': if (G.flags.c5Batizar3) await telaBatizar3(); else await say('* Livros empilhados até o teto da tenda. Um deles está aberto em "Fichas de criatura: por que fecham". Tem anotação na margem: "MAS A DELE NÃO."'); return;
    case 'forja': await telaEquip3(); return;
    case 'cozinha': await say(['* Cheiro de sopa de raiz. O Afonso assobia lá dentro.', '* Um caldeirão do tamanho do baú. Você sente uma coisa parecida com ciúme.', '* Pão de ontem na janela, para quem passar. Você pega um. Ninguém vê. Todo mundo vê.'][FRAME % 3]); return;
    case 'poco': await say('* A água lá embaixo reflete o céu. E uma tampa de baú. Você acena. A tampa acena.'); return;
    case 'fogueira': await say(fase3() === 'noite' ? '* A fogueira estala. Gente em volta, contando história. Alguém conta a do baú que engoliu um dragão. Está errada. Ninguém corrige.' : '* Brasa de ontem, coberta de cinza. De noite ela vira o centro do vale.'); return;
    case 'relogio': await say('* O relógio marca ' + horaFmt3() + '. Exatamente. ' + (G.flags.nomeAmp3 || 'A Ampulheta') + ' faria questão que você soubesse que é EXATAMENTE.'); return;
    case 'torre': await say('* Da torre dá para ver a estrada de Auren inteira. Por enquanto, ninguém vindo. Por enquanto.'); return;
    case 'placa': await say('* A placa diz "' + nomeVila3() + '". Alguém desenhou um baú com dentes embaixo. Bem desenhado, até.'); return;
    case 'varal': await say('* Lençóis secando ao vento. Um deles tem um rasgo em forma de tampa.'); return;
    case 'casa': case 'barraca': { const donos = (typeof MORADORES3 !== 'undefined' ? MORADORES3 : []).filter(D => D.casa === o.v && (!D.cond || D.cond())).map(D => D.nome); await say('* ' + (o.k === 'casa' ? 'Casa' : 'Barraca') + ' número ' + (o.v + 1) + (o.v === 6 ? '' : '') + (donos.length ? ', de ' + donos.join(' e ') : '') + '.' + (G.flags.c3Fim3 ? ' O número na porta foi pintado pelo Juvenal. O ' + (o.v === 6 ? '7' : (o.v + 1)) + ' está torto. Todos os setes estão tortos.' : ' Alguém que chegou sem nada e agora tem uma porta para fechar.')); return; }
    case 'mesa': await say('* A mesa comprida onde todo mundo almoça junto. Tem um lugar marcado com uma tampa desenhada a giz. É o seu.'); return;
  }
}
async function vmHistoria(hist) { await hist.run(); salvar3(); if (G.flags.c2Fim3 && !G.flags.c2FimCard3) { G.flags.c2FimCard3 = true; salvar3(); await fimCap2Card3(); } return 'saiu'; }
async function vmMenu() {
  const hist = proximaHistoria3();
  const ops = [
    { k: 'hist', label: hist ? '> ' + hist.nm : 'Seguir a história', d: hist ? hist.d + ' (também pelo QUADRO DE AVISOS na praça)' : 'Nada urgente agora. ' + metaTxt3(), disabled: !hist },
    { k: 'exp', label: 'Expedição', d: 'Sair do vale atrás de material (também pelo PORTÃO).' },
    { k: 'cons', label: 'Construir', d: 'Gastar material em prédios (também na MESA DE OBRAS).' },
    { k: 'conv', label: 'Conversar', d: 'Falar com alguém (ou ande até a pessoa e aperte Z).' },
    { k: 'desc', label: 'Descansar', d: 'Dormir até de manhã.' },
    { k: 'equip', label: 'Grupo e equipamento', d: 'Trocar equipamento.' }];
  for (const X of SEDE_EXTRA3) if (!X.cond || X.cond()) ops.push(X);
  ops.push({ k: 'salvar', label: 'Salvar', d: 'Guardar o jogo aqui.' });
  const i = await list({ x: -OXW() + Math.max(6, W - 150), y: 40, w: 140, title: nomeVila3() + ' · ' + horaFmt3(), items: ops, desc: n => ops[n] && ops[n].d, descY: 200, allowDisabled: false });
  if (i < 0) return; const k = ops[i].k;
  if (k === 'hist') return vmHistoria(hist);
  if (k === 'exp') { await escolherExpedicao3(); return 'saiu'; }
  if (k === 'cons') { await construir3(); return 'mudou'; }
  if (k === 'conv') { await conversar3(); return; }
  if (k === 'desc') { await descansar3(); return 'saiu'; }
  if (k === 'equip') { await telaEquip3(); return; }
  if (k === 'salvar') { salvar3(); sfx('item'); await say('* Salvo. ' + nomeVila3() + ', ' + horaFmt3() + '.'); return; }
  const X = SEDE_EXTRA3.find(q => q.k === k); if (X) { await X.run(); return 'mudou'; }
}

// ---------- desenho ----------
function vmLampAceso(o) { const h = H5(), i = (typeof LAMP5 !== 'undefined') ? LAMP5.findIndex(([x, y]) => x === o.x && y === o.y) : 0; return (h >= 18 + i * 0.12 || h < 6); }
function vmLuzes(noite, cx, cy) {   // de noite: escuro de verdade com buracos de luz (janelas, fogueira, lampiões, a chama da Lume)
  if (!noite) return;
  const c = VM.escuro || (VM.escuro = mk(520, 240)), x = c.getContext('2d'); x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, W, H);
  const f = fase3(), a = f === 'noite' || f === 'madrugada' ? 0.72 : f === 'entardecer' || f === 'amanhecer' ? 0.35 : 0;
  x.fillStyle = `rgba(8,10,34,${a})`; x.fillRect(0, 0, W, H);
  x.globalCompositeOperation = 'destination-out';
  const furo = (wx, wy, r, k = 1) => { const sx = wx - cx, sy = wy - cy; if (sx < -r || sx > W + r || sy < -r || sy > H + r) return; const g = x.createRadialGradient(sx, sy, 0, sx, sy, r); g.addColorStop(0, `rgba(0,0,0,${k})`); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.beginPath(); x.arc(sx, sy, r, 0, 7); x.fill(); };
  furo(22 * 16 + 8, 15 * 16 + 8, 70 + Math.sin(VM.tk / 7) * 3);
  for (const o of VMG.objs) { if (['barracao', 'casa', 'cozinha', 'forja', 'torre', 'tenda'].includes(o.k)) furo(o.x * 16 + o.w * 8, (o.y + o.h) * 16 - 6, o.k === 'forja' ? 50 : 34, 0.85); }
  furo(VM.px, VM.py - 8, 30, 0.6);
  for (const o of VMG.objs) if (o.k === 'lampiao' && vmLampAceso(o)) furo(o.x * 16 + 8, o.y * 16 + 2, 40, 0.85);
  for (const n of VM.npcs) if (!n.sumiu && (n.k === 'lume' || n.k === 'tiago' || n.k === 'pavio')) furo(n.x, n.y - 10, n.k === 'lume' ? 54 : n.k === 'pavio' ? 40 : 30, 0.9);
  if (typeof vmLuzesExtra === 'function') vmLuzesExtra(furo);
  x.globalCompositeOperation = 'source-over';
  bx.drawImage(c, 0, 0, W, H, 0, 0, W, H);
  // brilhos quentes por cima
  luz3(22 * 16 + 8 - cx, 15 * 16 + 4 - cy, 46, '#ff9a40', 0.22);
}
function vmDesenha(t) {
  const cx = Math.round(Math.max(0, Math.min(VMW * 16 - W, VM.px - W / 2))), cy = VM.camY != null ? VM.camY : Math.round(Math.max(0, Math.min(VMH * 16 - H, VM.py - H / 2 - 10)));
  VM.cam = [cx, cy];
  bx.drawImage(vmChao(), cx, cy, W, H, 0, 0, W, H);
  // água animada
  for (let ty = Math.floor(cy / 16); ty <= Math.floor((cy + H) / 16); ty++) for (let tx = Math.floor(cx / 16); tx <= Math.floor((cx + W) / 16); tx++) if (vmTile(tx, ty) === 'agua') { for (let i = 0; i < 2; i++) { const yy = (ty * 16 + ((t * 0.4 + i * 8 + tx * 5) % 16)) - cy; bx.fillStyle = 'rgba(180,220,255,0.35)'; bx.fillRect(tx * 16 + 3 + i * 6 - cx, Math.round(yy), 4, 1); } }
  if (typeof vmChaoVivo === 'function') vmChaoVivo(t, cx, cy);
  const noiteJan = ['noite', 'madrugada', 'entardecer'].includes(fase3());
  // tudo que tem altura, ordenado pelo pé
  const D = [];
  for (let ty = Math.max(0, Math.floor(cy / 16) - 1); ty <= Math.min(VMH - 1, Math.floor((cy + H) / 16) + 2); ty++) for (let tx = Math.max(0, Math.floor(cx / 16) - 1); tx <= Math.min(VMW - 1, Math.floor((cx + W) / 16) + 1); tx++) if (vmTile(tx, ty) === 'arv') D.push({ y: ty * 16 + 15, d: () => { const v = hash(tx, ty, 1) % 3, sw = Math.round(Math.sin(t / 50 + tx) * 0.6 + (VM.vento || 0) * (1.2 + Math.sin(t / 9 + tx + ty) * 0.6)); bx.drawImage(vmArvore(v), tx * 16 - 3 - cx + sw, ty * 16 - 14 - cy); } });
  for (const o of VMG.objs) {
    if (o.k === 'onibus' && VM.cut5 && VM.cut5.fase !== 'fora') continue;
    const ox = o.x * 16 - cx, oy = o.y * 16 - cy; if (ox > W + 40 || ox + o.w * 16 < -40 || oy > H + 60 || oy + o.h * 16 < -60) continue;
    D.push({ y: (o.y + o.h) * 16 - (o.k === 'varal' || o.k === 'ninho' || o.k === 'ninhoP' ? 8 : 1), d: () => {
      const c = vmArt(o, o.k === 'lampiao' ? vmLampAceso(o) : noiteJan); bx.drawImage(c, ox, (o.y + o.h) * 16 - c.height - cy);
      if (o.k === 'fogueira') fogueira3(t, ox + 8, oy + 14, true);
      if ((o.k === 'barracao' || o.k === 'cozinha' || o.k === 'forja') && t % 14 === 0) VM.part.push({ x: o.x * 16 + (o.k === 'barracao' ? o.w * 16 - 19 : o.k === 'forja' ? 11 : o.w * 16 - 12), y: (o.y + o.h) * 16 - c.height + 2, vx: 0.1, vy: -0.25, life: 90, c: 'rgba(210,210,220,0.5)', s: 2, leve: true });
      if (o.k === 'forja' && t % 6 === 0 && hora3() % 1440 > 7 * 60 && hora3() % 1440 < 19 * 60) VM.part.push({ x: o.x * 16 + o.w * 8 + ri5(-4, 4), y: (o.y + o.h) * 16 - 8, vx: ri5(-3, 3) / 10, vy: -0.6, life: 20, c: '#ffb040', s: 1 });
      if (o.k === 'varal') for (let i = 0; i < 3; i++) { const sw = Math.sin(t / 20 + i) * 2 + (VM.vento || 0) * 3; bx.fillStyle = ['#e8e8f0', '#e8a0b0', '#a0c8e8'][i]; bx.fillRect(ox + 10 + i * 16 + sw, oy + 2 + (i % 2), 9, 10); }
      if (o.k === 'relogio') { const hx = ox + o.w * 8, hy = (o.y + o.h) * 16 - c.height + 28 - cy, m = (hora3() % 720) / 720 * 6.283, mi = (hora3() % 60) / 60 * 6.283; bx.strokeStyle = '#1a1a22'; bx.beginPath(); bx.moveTo(hx, hy); bx.lineTo(hx + Math.sin(m) * 4, hy - Math.cos(m) * 4); bx.moveTo(hx, hy); bx.lineTo(hx + Math.sin(mi) * 6, hy - Math.cos(mi) * 6); bx.stroke(); }
      if (o.k === 'quadro' && proximaHistoria3()) { const b = Math.round(Math.sin(t / 8) * 2); bx.fillStyle = '#ffd040'; bx.fillRect(ox + 6, oy - 16 + b, 4, 8); bx.fillRect(ox + 6, oy - 6 + b, 4, 3); }
    } });
  }
  for (const n of VM.npcs) { if (n.sumiu) continue; const sx = Math.round(n.x - cx), sy = Math.round(n.y - cy); if (sx < -30 || sx > W + 30 || sy < -40 || sy > H + 40) continue; D.push({ y: n.y, d: () => { const c = vmSprNPC(n, t + n.k.length * 9); if (!c) return; const esq = c._esq === true, face = n.dir[0], flip = n.dir[0] && (esq ? face > 0 : face < 0); bx.fillStyle = 'rgba(0,0,0,0.25)'; bx.beginPath(); bx.ellipse(sx, sy, c.width / 3, 2, 0, 0, 7); bx.fill(); const by = sy - c.height + (n.anda ? -(Math.floor(t / 6) % 2) : 0); if (flip) { bx.save(); bx.translate(sx, 0); bx.scale(-1, 1); bx.drawImage(c, -Math.round(c.width / 2), by); bx.restore(); } else bx.drawImage(c, sx - Math.round(c.width / 2), by); if (n.def && typeof ativ5 === 'function') ativ5(n, sx, sy, t); } }); }
  // você
  D.push({ y: VM.py, d: () => { const pu = { dir: VM.dir, andando: VM.andando, st: {}, lado: 'p', humano: G.humano3 }; const c0 = G.humano3 ? sprHumano3(VM.passo, '', pu) : sprBau3(VM.passo, '', pu), c = meia(c0); if (!c) return; if (c0 && c0._esq !== undefined) c._esq = c0._esq; const sx = Math.round(VM.px - cx), sy = Math.round(VM.py - cy), esq = c._esq === true, flip = VM.dir[0] && (esq ? VM.dir[0] > 0 : VM.dir[0] < 0); bx.fillStyle = 'rgba(0,0,0,0.3)'; bx.beginPath(); bx.ellipse(sx, sy, c.width / 3, 2, 0, 0, 7); bx.fill(); if (flip) { bx.save(); bx.translate(sx, 0); bx.scale(-1, 1); bx.drawImage(c, -Math.round(c.width / 2), sy - c.height); bx.restore(); } else bx.drawImage(c, sx - Math.round(c.width / 2), sy - c.height); } });
  if (typeof vida5 === 'function') vida5(t, cx, cy, false);
  D.sort((a, b) => a.y - b.y); for (const q of D) q.d();
  if (typeof vida5 === 'function') vida5(t, cx, cy, true);
  // partículas do mundo
  for (let i = VM.part.length - 1; i >= 0; i--) { const p = VM.part[i]; p.x += p.vx + (p.leve ? (VM.vento || 0) * 0.6 : 0); p.y += p.vy; if (p.g) p.vy += p.g; if (p.osc) p.x += Math.sin((p.life + i) / 8) * p.osc; if (--p.life <= 0) { VM.part.splice(i, 1); continue; } bx.fillStyle = p.c; bx.fillRect(Math.round(p.x - cx), Math.round(p.y - cy), p.s, p.s); }
  if (VM.part.length > 200) VM.part.splice(0, VM.part.length - 200);
  if (typeof vmCeuVivo === 'function') vmCeuVivo(t, cx, cy);
  // céu: tom da hora e o escuro com luzes
  const f = fase3(); if (f === 'entardecer') { bx.fillStyle = 'rgba(255,120,60,0.12)'; bx.fillRect(0, 0, W, H); } if (f === 'amanhecer') { bx.fillStyle = 'rgba(255,200,170,0.10)'; bx.fillRect(0, 0, W, H); }
  vmLuzes(['noite', 'madrugada', 'entardecer', 'amanhecer'].includes(f), cx, cy);
  if (f === 'noite' || f === 'madrugada') for (let i = 0; i < 10; i++) { const x = (i * 97 + Math.sin(t / 30 + i) * 20 + 600) % W, y = (i * 53 + Math.cos(t / 25 + i) * 14 + 400) % H; if ((t + i * 7) % 60 < 40) { bx.fillStyle = '#d8ff70'; bx.fillRect(Math.round(x), Math.round(y), 1, 1); } }   // vagalumes
  // HUD
  hudVila3(); for (const h of SEDE_HUD3) if (!h._bg) h(t);
  const hora = W < 330 ? horaFmt3() : nomeVila3() + ' · ' + horaFmt3(); const hw = lineW(rich(hora)) + 10; bx.fillStyle = 'rgba(10,8,20,0.72)'; bx.fillRect(W - hw - 4, 4, hw, 13); txt(hora, W - hw + 1, 5, { col: '#f0e8d0' });
  const hist = proximaHistoria3(); if (hist) { const s = cabe7('! ' + hist.nm + (W < 330 ? '' : ' (quadro de avisos)'), W - 18); const w = lineW(rich(s)) + 10; bx.fillStyle = 'rgba(60,40,10,0.8)'; bx.fillRect(W - w - 4, 19, w, 13); txt(s, W - w + 1, 20, { col: '#ffd870' }); }
  const alvo = VM.ocup ? null : vmAlvo(); VM.aviso = alvo; if (UI.top()) return;
  const dica = alvo ? 'Z: ' + (alvo.tipo === 'npc' ? 'falar com ' + alvo.nome : alvo.nome) + '   X: menu' : 'Setas: andar   X: menu do vale';
  const dica7 = cabe7(dica, W - 20), dw = lineW(rich(dica7)) + 10; bx.fillStyle = 'rgba(10,8,20,0.75)'; bx.fillRect(Math.round(W / 2 - dw / 2), H - 16, dw, 13); txt(dica7, Math.round(W / 2 - dw / 2) + 5, H - 15, { col: alvo ? '#ffe8a0' : '#c8c0d8' });
}
function vmAtualiza() {
  VM.tk++;
  if (VM.tk % 30 === 0) { G.hora3 = hora3() + 1; const hum = fase3() !== 'noite' && fase3() !== 'madrugada'; if (hum !== G.humano3) { G.humano3 = hum; poeira3(W / 2, H / 2, 10, '#ffd870', { g: -0.04 }); } }
  for (const n of VM.npcs) vmAtualizaNPC(n);
  if (VM.ocup || UI.top()) { VM.andando = false; return; }
  let dx = (KEYS.right ? 1 : 0) - (KEYS.left ? 1 : 0), dy = (KEYS.down ? 1 : 0) - (KEYS.up ? 1 : 0);
  VM.andando = !!(dx || dy);
  if (VM.andando) {
    VM.dir = dx ? [dx, 0] : [0, dy]; VM.passo++;
    const v = G.humano3 ? 1.25 : 1.0, nx = VM.px + dx * v, ny = VM.py + dy * v;
    const ok = (x, y) => { for (const [ax, ay] of [[-5, -3], [5, -3], [-5, 0], [5, 0]]) if (!vmLivre(Math.floor((x + ax) / 16), Math.floor((y + ay) / 16))) return false; return true; };
    if (ok(nx, VM.py)) VM.px = nx; if (ok(VM.px, ny)) VM.py = ny;
    if (VM.py > 29 * 16 - 2) { VM.py = 29 * 16 - 4; VM.acao = { tipo: 'obj', o: VMG.objs.find(o => o.k === 'portao') }; }
  }
  if (btnp('a')) { const a = vmAlvo(); if (a) VM.acao = a; }
  if (btnp('b') || btnp('menu')) VM.acao = { tipo: 'menu' };   // B, C ou o botão ☰ da tela abrem o menu do vale
}

// ---------- a sede vira o mapa ----------
const vmDraw34 = t => { vmAtualiza(); vmDesenha(t); };
async function vilaMapa3() {
  if (VMG.sig !== vmAssinatura() || !VMG.t.length) { vmConstruir(); VM.npcs = null; }
  if (!VM.npcs) vmMontarNPCs();
  { const V3 = vila3(); for (const m in V3.mat) V3.mat[m] = Math.floor(V3.mat[m] || 0); }
  if (!vmLivre(Math.floor(VM.px / 16), Math.floor(VM.py / 16))) { VM.px = 22 * 16 + 8; VM.py = 21 * 16; }
  for (;;) {
    G.humano3 = fase3() !== 'noite' && fase3() !== 'madrugada';
    if (VMG.sig !== vmAssinatura()) { vmConstruir(); vmMontarNPCs(); }
    VM.acao = null; VM.ocup = false;
    cena3(vmDraw34, []); if (V.fade > 0.5) await fadeIn(16);
    if (!G.flags.avisoDom3 && (G.criaturas || []).length) { G.flags.avisoDom3 = true; await say('[Uma coisa mudou no inventário vivo. Agora você segura até ' + controle3(G.grupo3.find(m => m.id === 'bau')) + ' criaturas em campo ao mesmo tempo, escolhe qual sai e onde (até 2 casas), e cada uma tem GOLPES PRÓPRIOS. Enquanto elas lutam, você ganha técnicas de SINCRONIA: Ordem, Troca, Lamber a Ferida, Instigar, Recolher, Golpe Combinado e Sacrifício.]', 'sis'); await say('[E elas sentem: criatura que cai fica FERIDA até vocês descansarem; três quedas seguidas e ela vai embora. Vejam tudo no NINHO ou em Formação e criaturas > Inventário vivo.]', 'sis'); }
    { let n33 = 0; while (!VM.acao) { if (CENA3.bg === vmDraw34 && V.scene === 'cena' && V.fade > 0.5 && !V.tw && !UI.top()) { if (++n33 > 60) { n33 = 0; await fadeIn(12); continue; } } else n33 = 0; await wait(1); } }   /* v34: resgate da tela preta só no próprio mapa, depois de 1 s */
    const a = VM.acao; VM.ocup = true; VM.andando = false;
    let r;
    if (a.tipo === 'menu') r = await vmMenu();
    else if (a.tipo === 'npc') await vmFalar(a.n);
    else if (a.tipo === 'obj' && a.o) r = await vmUsar(a.o);
    salvar3();
    if (r === 'saiu') { VM.npcs = null; vmMontarNPCs(); if (VM.py > 27 * 16) VM.py = 25 * 16; }
    if (V.scene !== 'cena' || CENA3.atores.length) { if (V.fade < 0.5) { await fadeOut(10); } }
  }
}
sede3 = vilaMapa3;
