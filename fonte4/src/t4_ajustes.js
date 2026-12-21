// ================= T4 v13: AJUSTES (relatos do usuário) =================
// 1) "a Gaia está com 35k de vida; ela tem que ser a de mais vida, mas assim fica invencível": a vida da Gaia passa a ter
//    TETO: o maior entre 2x a vida do baú e 1,15x a maior vida do resto do grupo (ela continua a de mais vida). Aplicado no começo de cada luta e a cada volta no reino (pega subida
//    de nível também). A vida atual cai na mesma proporção.
// 2) "depois da luta contra o gigante no cais, fiquei travado": o fim do Cap. 1 punha o baú em (30,12) do Porto, que é um
//    caixote (sólido). irPara4 agora procura a casa andável mais perto sempre que o destino for sólido (conserta também quem
//    salvou travado: o "Continuar" passa por irPara4).
function ajusteGaia4() {
  try { const P = G.grupo3 || [], g = P.find(m => m.id === 'filhote'); if (!g) return; const outros = P.filter(m => m !== g && m.mhp > 0); if (!outros.length) return;
    const bau = P.find(m => m.id === 'bau'), teto = Math.round(Math.max(Math.max(...outros.map(m => m.mhp)) * 1.15, (bau ? bau.mhp : 0) * 2)); if (g.mhp <= teto) return; const f = g.hp / g.mhp; g.mhp = teto; g.hp = Math.max(1, Math.round(teto * f)); } catch (e) { }
}
{ const _a3g = arena3; arena3 = function (cfg) { ajusteGaia4(); const r = _a3g.apply(this, arguments);
  try { if (AR) for (const u of AR.u) if (u.id === 'filhote' && u.lado === 'p') { const m = (G.grupo3 || []).find(q => q.id === 'filhote'); if (m && u.mhp > m.mhp) { u.mhp = m.mhp; u.hp = Math.min(u.hp, u.mhp); } } } catch (e) { }
  return r; }; }
EVT4.push(async function () {  /* _r4g */ ajusteGaia4(); });
{ const _ip4 = irPara4; irPara4 = function (mapa, x, y) {
  try { const d = CIDADES12[mapa]; if (d) { const sol = (a, b) => a < 0 || b < 0 || a >= d.w || b >= d.h || SOLIDO12.has((d.rows[b] || '')[a]);
    if (sol(x, y)) { const vis = new Set([x + ',' + y]), q = [[x, y]]; while (q.length) { const [a, b] = q.shift(); if (!sol(a, b)) { x = a; y = b; break; }
      for (const [dx, dy] of [[0, 1], [1, 0], [-1, 0], [0, -1]]) { const k = (a + dx) + ',' + (b + dy); if (!vis.has(k) && a + dx >= 0 && b + dy >= 0 && a + dx < d.w && b + dy < d.h) { vis.add(k); q.push([a + dx, b + dy]); } } } } } } catch (e) { }
  return _ip4.call(this, mapa, x, y); }; }

// 3) "o baú está de gente e as falas falam dele como baú (baú com dente, segurou pela alça, beijo na tampa)": quando o baú
//    está de GENTE (G.humano3), o texto passa por adaptaGente4: o corpo de baú vira o corpo de gente (tampa -> rosto/ombro/
//    peito/mão conforme a frase, alça -> mão, fechadura -> orelha/olhos). Os reencontros que dependem do corpo de baú (o Caio
//    reconhece pela tampa e pelos dentes; o Duda pela dobradiça torta) agora acontecem com o baú de BAÚ.
const GENTE4 = [
  [/\bbeij(o|ou|a|ar|ando)( \w+)?( demorado)? na (sua )?tampa\b/gi, (m, a, b, c) => 'beij' + a + (b || '') + (c || '') + ' no rosto'],
  [/\bbeijo na tampa\b/gi, 'beijo no rosto'],
  [/\bna tampa dele\b/gi, 'no rosto dele'],
  [/\bencosta a testa na sua tampa\b/gi, 'encosta a testa no seu peito'],
  [/\b(bate|bater|batendo) na (sua )?tampa\b/gi, (m, a) => a + ' no peito'],
  [/\bA tampa bate sozinha\b/g, 'Você bate no peito sem querer'],
  [/\bA tampa está tremendo\b/g, 'As suas mãos estão tremendo'],
  [/\ba fechadura dele está tremendo\b/gi, 'as mãos dele estão tremendo'],
  [/\bA fechadura dá uma piscadinha\b/g, 'Você dá uma piscadinha'],
  [/\b(atrás|em cima) da sua fechadura\b/gi, (m, a) => a + ' da sua orelha'],
  [/\bpela fechadura\b/gi, 'pela porta'],
  [/\bEncosta a tampa\b/g, 'Encosta a testa'], [/\bencosta a tampa\b/g, 'encosta a mão'],
  [/\b(pousa|entra|esquenta|cai) na sua tampa\b/gi, (m, a) => a + (a.toLowerCase() === 'entra' ? ' no seu peito' : ' no seu ombro')],
  [/\b(perto|em cima) da sua tampa\b/gi, (m, a) => a + ' do seu rosto'],
  [/\bbate na tampa como\b/gi, 'bate no rosto como'],
  [/\bte cheiram a tampa\b/gi, 'te cheiram a mão'],
  [/\b(com )?neve na tampa\b/gi, (m, a) => (a || '') + 'neve no cabelo'],
  [/\bna onze, a tampa está cansada\b/gi, 'Na onze, o fôlego acabou'],
  [/\bpela alça\b/gi, 'pela mão'], [/\bna alça\b/gi, 'na mão'], [/\ba alça do baú\b/gi, 'a mão do baú'], [/\bsegura(m|va)? a (sua )?alça\b/gi, (m, a) => 'segura' + (a || '') + ' a sua mão'],
  [/\bum baú com DENTE\b/g, 'um baú com DENTE, mesmo de gente']
];
function adaptaGente4(t) { if (typeof t !== 'string' || !G.humano3) return t; let s = t; for (const [re, by] of GENTE4) s = s.replace(re, by); return s; }
{ const _sayG = say; say = function (text, who, opt) { if (G && G.humano3 && typeof text === 'string') text = adaptaGente4(text); return _sayG.call(this, text, who, opt); }; }

// 4) "a IA dos inimigos está ruim: andando no mapa, não tentam me atacar, ficam só com o '!' vermelho": as PATRULHAS
//    (npc.luta) agora te VEEM (5 casas; lobo e caçador 6) e CORREM ATRÁS de você; desistem se você abrir 9 casas. Andam um
//    pouco mais devagar que você (dá para fugir). Correndo, o "!" fica aceso e maior. Depois de uma luta (ganha ou perdida),
//    a patrulha te vê, toma meio segundo de susto, e corre; depois de uma luta fica 6 s quieta, para você não cair na mesma luta de novo na hora.
const CALMA4 = {};
const VISTA4 = { lobos: 6, lobosP3: 6, cacador: 6 };
{ const _naP = npcAnda12; npcAnda12 = function (n, todos) {
  if (!n.luta || n.some || !CID12.P || !CID12.d || G.flags['venc4_' + n.id]) return _naP.apply(this, arguments);
  const P = CID12.P, d = CID12.d, dx = P.x - n.px, dy = P.y - n.py, dist = Math.hypot(dx, dy) / 16, agora = performance.now();
  if (CALMA4[n.id] && agora < CALMA4[n.id]) { n._caca = false; return _naP.apply(this, arguments); }
  const vista = VISTA4[n.luta] || 5;
  if (!n._caca && dist <= vista) { n._caca = true; n._susto = 28; n.cam = null; n.alvoPx = null; n.acao = null; try { sfx('blipLow'); } catch (e) { } }
  if (n._caca && dist > 9) { n._caca = false; n.cam = null; n.alvoPx = null; n.pausa = 40; }
  if (!n._caca) return _naP.apply(this, arguments);
  if (n._susto > 0) { n._susto--; n.mov = false; n.dir = Math.abs(dx) > Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy) || 1]; return; }   // meio segundo de susto antes de correr
  const livre = (x, y) => { const tx = Math.floor(x / 16), ty = Math.floor((y - 2) / 16), ch = (d.rows[ty] || '')[tx]; return ch !== undefined && !SOLIDO12.has(ch); };
  const v = /lobo/i.test(n.luta) ? 1.05 : 0.95, L = Math.hypot(dx, dy) || 1, mx = dx / L * v, my = dy / L * v;
  let moveu = false; if (livre(n.px + mx, n.py)) { n.px += mx; moveu = true; } if (livre(n.px, n.py + my)) { n.py += my; moveu = true; }
  if (!moveu) { if (livre(n.px + Math.sign(dx) * v, n.py)) n.px += Math.sign(dx) * v; else if (livre(n.px, n.py + Math.sign(dy) * v)) n.py += Math.sign(dy) * v; }
  n.dir = Math.abs(dx) > Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy) || 1]; n.mov = true; n.acao = null;
}; }
{ const _dpC = depois12; depois12 = function (cx, cy, t, npcs) { _dpC.apply(this, arguments);
  const ag = performance.now(); for (const n of npcs || []) if (n.luta && n._sd && CALMA4[n.id] && ag < CALMA4[n.id]) n._sd.x = -99;
  for (const n of npcs || []) { if (!n.luta || !n._caca || n.some) continue; const sx = Math.round(n.px - cx), sy = Math.round(n.py - cy);
    bx.fillStyle = '#000'; bx.fillRect(sx - 4, sy - 51, 9, 13); bx.fillStyle = '#ff3a2a'; bx.fillRect(sx - 3, sy - 50, 3, 8); bx.fillRect(sx - 3, sy - 41, 3, 2); bx.fillRect(sx + 1, sy - 50, 3, 8); bx.fillRect(sx + 1, sy - 41, 3, 2); } }; }
{ const _lp4 = lutaPatrulha4; lutaPatrulha4 = async function (id) { try { return await _lp4.apply(this, arguments); } finally { CALMA4[id] = performance.now() + 6000; } }; }

// 5) "os guardados estão meio fracos, ficando para trás (não têm nível para evoluir)": na T4 os GUARDADOS CRESCEM COM O
//    BAÚ. Ao sair da tampa, cada um copia uma fatia dos números do baú naquela luta (vida, ataque, defesa, vel., tenacidade),
//    conforme o papel: a Ampulheta (magia/apoio), o Sino (corpo/tanque), a Caixa (magia rápida). E ficam 1 rodada a mais.
const PAPEL_G4 = {
  ampulhetaG: { hp: 0.9, f: 0.55, m: 1.1, df: 0.9, dm: 1.0 },
  sinoG: { hp: 1.25, f: 1.15, m: 0.4, df: 1.15, dm: 0.9 },
  caixaG: { hp: 0.8, f: 0.45, m: 1.15, df: 0.8, dm: 1.05 },
  urnaG: { hp: 0.95, f: 0.4, m: 1.1, df: 0.9, dm: 1.1 }
};
function cresceGuardado4(g, B) {
  const P = PAPEL_G4[g.id] || { hp: 0.9, f: 0.8, m: 0.8, df: 0.95, dm: 0.95 }, top = Math.max(B.atkF || 0, B.atkM || 0);
  const up = (k, v) => { v = Math.round(v); if (v > (g[k] || 0)) g[k] = v; };
  up('mhp', B.mhp * P.hp); g.hp = g.mhp; up('atkF', top * P.f); up('atkM', top * P.m); up('defF', (B.defF || 0) * P.df); up('defM', (B.defM || 0) * P.dm);
  up('vel', B.vel || 0); up('ten', B.ten || 0); g.lv = Math.max(g.lv || 0, B.lv || 0); if (g.dura) g.dura += 1;
}
{ const T = TEC3.invocarGuardado46; if (T) { const _rg = T.run; T.run = async function (u) { const antes = new Set(AR.u); const r = await _rg.apply(this, arguments);
  try { for (const g of AR.u) if (!antes.has(g) && g.lado === 'p' && (g.guardado || g.invocada) && g.id !== 'filhote') { cresceGuardado4(g, u); num(g, 'CRESCEU COM O BAÚ', '#ffd890'); } } catch (e) { }
  return r; }; } }

// 6) "a ampulheta não estava disponível em Invocar Guardado": a técnica só aparece com G.flags.c5Amp3, e o Cap. 7 da T3
//    escondia a Ampulheta com G.flags.c7Sep (a separação). Na T4 a separação acabou e quem tem a Ampulheta (c5Fim3, ou já deu
//    nome a ela) sempre pode chamá-la. Arruma saves que vieram da T3 com essas marcas tortas.
function arrumaAmp4() { const F = G.flags; if (!F) return; if (F.t4) F.c7Sep = false; if (F.c5Fim3 || F.nomeAmp3) F.c5Amp3 = true; }
{ const _a3a = arena3; arena3 = function () { arrumaAmp4(); return _a3a.apply(this, arguments); }; }
EVT4.push(async function () {  /* _r4a */ arrumaAmp4(); });
// v33: ATAQUE BÁSICO de cada guardado no atributo certo. Sem ARMA3 própria, a Caixa, o Sino e a Urna usavam a "Mordida" do baú
// (FÍSICA). A Caixa e a Urna são MÁGICAS (atkM alto, atkF baixo): o básico delas batia fraco. O Sino é físico (só ganha nome).
Object.assign(ARMA3, {
  caixaG: { nm: 'Nota Aguda', min: 1, max: 3, forma: 'unico', pow: 1.0, mag: true },
  urnaG: { nm: 'Brasa com Rosto', min: 1, max: 3, forma: 'unico', pow: 1.0, mag: true },
  sinoG: { nm: 'Badalo', min: 1, max: 1, forma: 'unico', pow: 1.0 }
});
// v33: RESISTÊNCIA A ESTADOS na T4. A T3 decide com um d20 (CD = 4 + chance/7; bônus do alvo = (TEN−8)/2, +5 se chefe), feito
// para inimigos de TEN 8–20. Os inimigos da T4 têm TEN 20–90: um Caranguejo de TEN 40 ganhava +16 e resistia SEMPRE (o SONO da
// Caixa nunca pegava). Agora, SÓ para inimigos, o bônus de TEN cai para (TEN−8)/10 (o chefe mantém o +5). Aliados: igual.
// Exemplo, Cantiga de Ninar (45%): TEN 12 → ~45%; TEN 40 → ~30%. SONO em CHEFE: vale a chance escrita (Ninar 18%, Canção 28%).
{ const _ae4 = aplicarEst3; aplicarEst3 = function (u, k, dur, base, quiet) {
  if (!u || u.lado !== 'e' || base == null || base >= 100 || !AR) return _ae4.apply(this, arguments);
  if (k === 'sono' && u.chefe) { if (Math.random() * 100 < base) return _ae4.call(this, u, k, dur, 100, quiet); if (!quiet) num(u, 'RESISTIU', '#c8c0d8'); return false; }   // chefe: a chance escrita na técnica, sem dado
  const t0 = u.ten; u.ten = 8 + Math.max(0, (t0 || 8) - 8) / 5; try { return _ae4.apply(this, arguments); } finally { u.ten = t0; } }; }
