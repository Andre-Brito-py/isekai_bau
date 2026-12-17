// ================= T3: COMBATE v0.4 — ESTADOS, RESISTÊNCIAS, TÉCNICAS DA T2, GRIMÓRIO DE CÍRCULOS, ÂMBAR, PASSOS =================
// Pedido do usuário: "deve ter limite do quanto o personagem consegue andar por turno", "mantenha a mecânica de magias
// do jogo 2 (a de criar círculos)", "animações de caminhada no combate", "pesquise o combate de Wakfu e se inspire",
// "status e resistência de Baldur's Gate", "lembre-se das habilidades dos personagens e como funcionavam na T2".
// INSPIRAÇÃO (só mecânica, nada copiado):
//  WAKFU: AÇÃO (6 por vez) e PASSOS POUCOS e fixos (3-4); TRAVAR (bloqueio x esquiva: sair do lado de um inimigo custa
//    passo, mas escapar pelas COSTAS dele é de graça); direção (costas x1.25, lado x1.1); empurrão com colisão; invocação
//    age depois do invocador; RECARGA das técnicas fortes; RESISTÊNCIA em % por elemento.
//  BALDUR'S GATE: TESTE DE RESISTÊNCIA (Tenacidade) contra cada estado, com a chance mostrada; RESISTENTE (x0.5),
//    VULNERÁVEL (x1.5), IMUNE; ESTADOS que se combinam com o terreno (Molhado: raio e frio x1.5, fogo x0.5; Molhado +
//    Geada = Congelado; Queimando apaga na água); CAÍDO (levantar custa passos, golpe contra ele +25%); terreno alto.
//  T2 (o que a série já tinha): as técnicas de cada um por nível, a Mordida de Tinta do Escriba, Marca de Runa,
//    Reescrever do Palimpsesto, as cantigas da Lume, a lança da Rita, a forma humana com o Aro de Dentes, a Voz de Âmbar
//    da moça, e o GRIMÓRIO DE CÍRCULOS (sigilo = elemento, sinais = forma, marca, tamanho; nome em Palavras de Poder).

// ---------- passos (limite por vez, estilo Wakfu) ----------
const PASSOS3 = { bau: 3, lume: 3, rita: 4, tiago: 3, cao: 4, cacador: 3, besteiro: 3 };
// ---------- resistências (% ; negativo = vulnerável) ----------
const TIPOS3 = { fisico: 'Físico', brasa: 'Fogo', geada: 'Frio', faisca: 'Raio', seiva: 'Vida', luz: 'Luz', sombra: 'Sombra', vao: 'Vão' };
const RES3 = {
  bau: { brasa: -25, sombra: 25, vao: 50 },          // Palimpsesto: papel queima; o Vão é dele
  bauH: { vao: 50 },
  lume: { brasa: 50, luz: 50, geada: -25 },
  rita: { fisico: 25, faisca: -25 },
  tiago: { fisico: 25, luz: 25 },
  cao: { brasa: -50, sombra: 25 },
  cacador: { fisico: 25, faisca: -50, vao: 50 },      // couro grosso; corrente de metal; treinados contra dobra
  besteiro: { sombra: 50, brasa: -25, vao: 25 }
};
function resDe3(u, tipo) {
  if (tipo === 'puro') return 0;
  let r = ((RES3[u.humano ? 'bauH' : u.id] || {})[tipo]) || 0;
  if (u.st.molhado) { if (tipo === 'faisca' || tipo === 'geada') r -= 50; if (tipo === 'brasa') r += 50; }
  if (u.st.quebrado) r -= 30;
  if (u.st.reescrito && tipo !== 'fisico') r -= 50;
  if (u.st.veu && u.st.veu.el === tipo) r += 50;
  return clamp(r, -100, 100);
}
const rotuloRes = r => r >= 100 ? 'imune' : r >= 25 ? 'resiste' : r <= -25 ? 'FRACO' : '—';

// ---------- ESTADOS ----------
const EST3 = {
  queimando: { nm: 'Queimando', c: '#ff8a40', d: 'Perde 6% da vida no começo da vez. Água apaga.' },
  molhado: { nm: 'Molhado', c: '#5ab0ff', d: 'Raio e frio x1.5, fogo x0.5. Apaga o fogo.' },
  lento: { nm: 'Lento', c: '#8fe3ff', d: '-1 passo.' },
  congelado: { nm: 'Congelado', c: '#c8f0ff', d: 'Perde a vez. Golpe físico quebra o gelo (x1.3).' },
  tonto: { nm: 'Tonto', c: '#ffe066', d: '-3 de ação na próxima vez.' },
  sono: { nm: 'Dormindo', c: '#b0a0ff', d: 'Perde a vez. Acorda ao levar dano.' },
  fraco: { nm: 'Enfraquecido', c: '#8a7a9a', d: 'O próximo golpe dele sai 40% mais fraco.' },
  marcado: { nm: 'Marcado', c: '#ff6a8a', d: 'Magia nele +30%.' },
  caido: { nm: 'Caído', c: '#c8a878', d: 'Levantar custa 2 passos. Golpe contra ele +25%.' },
  enraizado: { nm: 'Enraizado', c: '#6ac060', d: 'Sem passos.' },
  quebrado: { nm: 'Quebrado', c: '#e0e0e0', d: 'Todas as resistências -30.' },
  reescrito: { nm: 'Reescrito', c: '#ff7a6a', d: 'Fraco a todos os elementos (-50).' },
  vela: { nm: 'Vela', c: '#ffd890', d: 'O próximo golpe recebido sai pela metade.' },
  reflete: { nm: 'Tampa Refletora', c: '#e8e0c8', d: 'Metade do dano e devolve uma mordida.' },
  contra: { nm: 'Contragolpe', c: '#ffb0a0', d: 'Revida golpes corpo a corpo.' },
  grito: { nm: 'Grito', c: '#ff9a40', d: '+20% de dano.' },
  regen: { nm: 'Seiva', c: '#8aff9a', d: 'Cura 8% no começo da vez.' },
  esquiva: { nm: 'Passo Ligeiro', c: '#e8f8ff', d: 'O próximo golpe atravessa um fantasma (metade).' },
  revelado: { nm: 'Lido', c: '#ffd890', d: 'Resistências à mostra.' },
  selado: { nm: 'Selado', c: '#c83a3a', d: 'Sem magia na próxima vez.' }
};
// TESTE DE RESISTÊNCIA (Tenacidade), como no Baldur's Gate: a chance de pegar o estado aparece antes
function chanceEstado3(u, base) { return clamp(Math.round(base - (u.ten || 8) * 1.2 - (u.chefe ? 25 : 0)), 5, 95); }
function aplicarEst3(u, k, dur, base = 100, quiet) {
  if (!u || u.hp <= 0) return false;
  const ch = base >= 100 ? 100 : chanceEstado3(u, base);
  if (Math.random() * 100 >= ch) { if (!quiet) num(u, 'RESISTIU', '#c8c0d8'); return false; }
  u.st[k] = Math.max(u.st[k] || 0, dur);
  if (k === 'molhado' && u.st.queimando) { u.st.queimando = 0; num(u, 'APAGOU', '#8fe3ff'); }
  if (k === 'queimando' && u.st.molhado) { u.st.queimando = 0; return false; }
  if (k === 'sono') u.st.sono = dur;
  if (!quiet) num(u, EST3[k].nm.toUpperCase(), EST3[k].c);
  return true;
}
// começo da vez: estados que tiram, curam, prendem
{ const _pv = proximaVez; proximaVez = async function () {
  if (!AR || AR.fimFeito) return _pv.apply(this, arguments);
  // espia quem vai agir para processar os estados antes
  while (AR.fila.length && AR.fila[0].hp <= 0) AR.fila.shift();
  const u = AR.fila[0];
  if (u) {
    u._passosBase = PASSOS3[u.humano ? 'bauH' : u.id] || u.psMax || 3; if (u.humano) u._passosBase = 4;
    for (const k in u.rec || {}) if (u.rec[k] > 0) u.rec[k]--;
    if (u.st.queimando) { const d = Math.max(1, Math.round(u.mhp * 0.06)); dano(u, d, '#ff8a40', { tag: 'QUEIMANDO' }); await wait(14); }
    if (u.st.regen) { const h = Math.round(u.mhp * 0.08); u.hp = Math.min(u.mhp, u.hp + h); num(u, '+' + h, '#8aff9a'); }
    await checarMinas3(u);
    if (u.hp <= 0) { AR.fila.shift(); return proximaVez(); }
    if (u.st.congelado || u.st.sono) {
      const k = u.st.congelado ? 'congelado' : 'sono'; falaArena(u.nome + (k === 'sono' ? ' está dormindo.' : ' está congelado.')); AR.fila.shift(); AR.vez = u;
      tickEst3(u); await wait(36); return proximaVez();
    }
  }
  return _pv.apply(this, arguments);
}; }
function tickEst3(u) { for (const k of ['queimando', 'molhado', 'lento', 'congelado', 'tonto', 'sono', 'marcado', 'enraizado', 'quebrado', 'reescrito', 'grito', 'regen', 'selado', 'contra']) if (u.st[k] > 0) u.st[k]--; }
// ajusta ação e passos no começo da vez (depois que o motor zerou)
function prepVez3(u) {
  u.ps = u.psMax = u._passosBase || PASSOS3[u.id] || 3;
  if (u.st.lento) u.ps = Math.max(1, u.ps - 1);
  if (u.st.enraizado) u.ps = 0;
  if (u.st.caido) { u.ps = Math.max(0, u.ps - 2); u.st.caido = 0; falaArena(u.nome + ' se levanta (-2 passos).'); }
  if (u.st.tonto) { u.ap = Math.max(0, u.ap - 3); }
  tickEst3(u);
}
{ const _mv = menuVez; menuVez = async function (u) { if (!u._prep) { u._prep = true; prepVez3(u); } return menuVez3(u); }; }
{ const _ia = iaTurno; iaTurno = async function (e) { prepVez3(e); return _ia.apply(this, arguments); }; }
{ const _pv2 = proximaVez; proximaVez = async function () { if (AR && AR.vez) AR.vez._prep = false; return _pv2.apply(this, arguments); }; }

// ---------- dano com tipo, resistência e estados ----------
let TIPO3 = 'fisico';
calc3 = function (a, d, pow, mag) {
  const atq = mag ? a.atkM : (a.escriba && !mag ? Math.max(a.atkF, a.atkM * 0.85) : a.atkF), df = mag ? d.defM : d.defF;
  let v = atq * pow * 3.2 * 60 / (60 + df) * rand(0.92, 1.08);
  const tipo = mag ? TIPO3 : 'fisico'; v *= 1 - resDe3(d, tipo) / 100;
  if (mag && d.st.marcado) v *= 1.3;
  if (d.st.caido && !mag) v *= 1.25;
  if (d.st.congelado && !mag) { v *= 1.3; d.st.congelado = 0; num(d, 'GELO QUEBRA', '#c8f0ff'); }
  if (a.st.fraco) { v *= 0.6; a.st.fraco = 0; }
  if (a.st.grito) v *= 1.2;
  return Math.max(1, Math.round(v));
};
{ const _d = dano; dano = function (u, d, cor, o = {}) {
  if (u.st.vela) { d = Math.round(d * 0.5); u.st.vela = 0; o.tag = (o.tag ? o.tag + ' ' : '') + 'VELA'; }
  if (u.st.esquiva) { d = Math.round(d * 0.5); u.st.esquiva = 0; o.tag = (o.tag ? o.tag + ' ' : '') + 'FANTASMA'; }
  if (u.st.reflete > 0) { d = Math.round(d * 0.5); u.st.reflete--; o.tag = (o.tag ? o.tag + ' ' : '') + 'REFLETE'; AR._reflete = u; }
  if (u.st.sono) { u.st.sono = 0; num(u, 'ACORDOU', '#b0a0ff'); }
  // Pressentimento (Voz de Âmbar): 1 vez por luta, um aliado que cairia fica com 1
  if (u.lado === 'p' && !u.invocada && u.hp - d <= 0 && mocaT3() && (AR._pressent || 0) < (G.flags.mocaEvo48 ? 2 : 1)) { AR._pressent = (AR._pressent || 0) + 1; d = u.hp - 1; o.tag = 'PRESSENTIMENTO'; falaArena('[Eu vi chegando.] ' + u.nome + ' fica de pé com 1.'); }
  if (u.lado === 'p') ambar3(4); else if (AR.vez && AR.vez.id === 'bau') ambar3(6);
  return _d.call(this, u, d, cor, o);
}; }
{ const _g = golpe; golpe = async function (a, d, pow, mag, longe) {
  await _g.apply(this, arguments);
  if (AR._reflete && AR._reflete === d && a.hp > 0) { AR._reflete = null; num(d, 'MORDE DE VOLTA', '#e8e0c8'); dano(a, Math.round(calc3(d, a, 0.5, false)), '#e8e0c8'); }
  if (a.lado === 'e' && a.efeito && d.hp > 0 && !a.invocada) aplicarEst3(d, a.efeito[0], a.efeito[1], a.efeito[2]);
  if (d.st.contra && d.hp > 0 && a.hp > 0 && corpo3(a, d) && !longe) { d.st.contra--; await wait(6); num(d, 'CONTRAGOLPE', '#ffb0a0'); await _g.call(this, d, a, 0.7, false, false); }
}; }
// faísca que corre pela água + estados dos elementos: usado pelos círculos e técnicas
const ELX3 = {
  brasa: { nm: 'Brasa', c: '#ff8a40', tipo: 'brasa', st: ['queimando', 2, 45] },
  geada: { nm: 'Geada', c: '#8fe3ff', tipo: 'geada', st: ['lento', 2, 55] },
  seiva: { nm: 'Seiva', c: '#8aff9a', tipo: 'seiva', cura: true, st: ['enraizado', 1, 30] },
  faisca: { nm: 'Faísca', c: '#ffe066', tipo: 'faisca', st: ['tonto', 1, 35] },
  fuligem: { nm: 'Fuligem', c: '#6a6070', tipo: 'sombra', st: ['fraco', 2, 45] },
  areia: { nm: 'Areia', c: '#e0c890', tipo: 'fisico', st: ['lento', 2, 40] },
  sal: { nm: 'Sal', c: '#f4f0e8', tipo: 'fisico', st: ['quebrado', 2, 50] },
  ambar: { nm: 'Âmbar', c: '#ffb040', tipo: 'puro', st: ['enraizado', 1, 45] },
  sombra: { nm: 'Sombra', c: '#7a5aa8', tipo: 'sombra', st: ['fraco', 2, 55] },
  vento: { nm: 'Vento', c: '#d8f0e8', tipo: 'fisico', empurra: 1 },
  polvora: { nm: 'Pólvora', c: '#ff6a3a', tipo: 'brasa', explode: true, st: ['queimando', 2, 30] },
  canto: { nm: 'Canto', c: '#ffd0f0', tipo: 'luz', st: ['tonto', 1, 25], curaGrupo: 0.04 },
  ceu: { nm: 'Céu', c: '#fff0b0', tipo: 'luz', limpa: true },
  vao: { nm: 'Vão', c: '#c890ff', tipo: 'vao', puxa: 1 }
};
Object.assign(ELEM3, ELX3);

// ---------- O GRIMÓRIO DE CÍRCULOS (T2 -> grade) ----------
// SIGILO (elemento; dois = fusão), SINAIS (forma), MARCA (modificador) e TAMANHO. Nome em Palavras de Poder (T2 v119).
const FORMA3G = {
  dardo: { nm: 'Dardo', ac: 3, pm: 8, pow: 1.0, alc: [1, 6], visao: true, d: 'Projétil num alvo; o tamanho abre a explosão no ponto.' },
  onda: { nm: 'Onda', ac: 4, pm: 11, pow: 0.8, alc: [1, 1], linha: true, d: 'Sai de você em linha reta e atravessa (3/4/5 casas).' },
  veu: { nm: 'Véu', ac: 3, pm: 9, pow: 0, alc: [0, 4], aliado: true, d: 'Protege aliados: metade do próximo golpe e +50 de resistência ao elemento.' },
  corrente: { nm: 'Corrente', ac: 4, pm: 12, pow: 0.75, alc: [1, 5], visao: true, salta: true, d: 'Acerta e SALTA para inimigos perto (65%, depois 40%).' },
  ancora: { nm: 'Âncora', ac: 5, pm: 14, pow: 1.6, alc: [1, 4], visao: true, d: 'Pesada: muito dano num alvo e ENRAÍZA.' },
  mina: { nm: 'Mina', ac: 3, pm: 9, pow: 1.3, alc: [1, 4], mina: true, d: 'Glifo no chão: explode quando um inimigo entra ou começa a vez em cima (3 rodadas).' },
  coro: { nm: 'Coro', ac: 5, pm: 15, pow: 0.7, alc: [0, 0], coro: true, d: 'Todos os inimigos à sua volta (raio 1/2/3).' },
  chave: { nm: 'Chave', ac: 3, pm: 9, pow: 0.6, alc: [1, 5], visao: true, d: 'Abre a defesa: QUEBRADO (-30 em tudo) por 2 rodadas.' }
};
const MARCA3G = {
  foco: { nm: 'Foco', pow: 1.6, pm: 1.6, d: '+60% de força, 60% mais caro.' },
  eco: { nm: 'Eco', d: 'Repete com 50% na próxima rodada.' },
  selo: { nm: 'Selo', d: 'SELA: sem magia na próxima vez (teste).' },
  dreno: { nm: 'Dreno', d: 'Devolve 30% do dano como vida.' },
  bandeira: { nm: 'Bandeira', d: 'Aliados perto ganham Grito (+20%) por 2.' },
  nome: { nm: 'Nome', pow: 1.3, d: '+30% contra chefes.' }
};
const TAMG = { p: { nm: 'pequeno', pow: 0.8, pm: 0.7, ac: -1, raio: 0 }, m: { nm: 'médio', pow: 1, pm: 1, ac: 0, raio: 1 }, g: { nm: 'grande', pow: 1.25, pm: 1.4, ac: 1, raio: 2 } };
const RAIZ = { brasa: 'Vul', geada: 'Hiel', seiva: 'Vire', fuligem: 'Mor', areia: 'Sab', ambar: 'Amb', sal: 'Hal', faisca: 'Zir', sombra: 'Nox', vento: 'Aer', polvora: 'Bra', canto: 'Lir', ceu: 'Cel', vao: 'Vo' };
const LIGA = { brasa: 'ra', geada: 'dor', seiva: 'via', fuligem: 'mo', areia: 'sa', ambar: 'bel', sal: 'ha', faisca: 'zi', sombra: 'nu', vento: 'ae', polvora: 'bak', canto: 'li', ceu: 'ce', vao: 'vo' };
const FIMF = { dardo: 'trak', onda: 'veis', veu: 'lin', corrente: 'kett', ancora: 'gorn', mina: 'tep', coro: 'kant', chave: 'kles' };
const MARCF = { foco: 'ix', eco: 'reth', selo: 'um', dreno: 'sug', bandeira: 'fan', nome: 'ae' };
function nomePagina3(p) {
  let w = RAIZ[p.e1] || 'Ar';
  if (p.e2 && p.e2 === p.e1) w += "'" + (RAIZ[p.e1] || 'ar').toLowerCase(); else if (p.e2) w += LIGA[p.e2] || 'a';
  w += FIMF[p.f] || 'is'; if (p.m) w += MARCF[p.m] || '';
  if (p.t === 'p') w += 'in'; if (p.t === 'g') w = 'Ur' + w.toLowerCase();
  return w.charAt(0).toUpperCase() + w.slice(1);
}
function custoPagina3(p, u) {
  const F = FORMA3G[p.f], T = TAMG[p.t]; let pm = F.pm * T.pm * (p.e2 ? 1.4 : 1) * (p.m === 'foco' ? 1.6 : 1);
  if (mocaT3()) pm *= 0.8; if (u && u.escriba) pm *= 0.85;
  return { ac: Math.max(2, F.ac + T.ac), pm: Math.round(pm) };
}
function descPagina3(p) {
  const F = FORMA3G[p.f], E1 = ELX3[p.e1], E2 = p.e2 && ELX3[p.e2];
  return '"' + E1.nm + (E2 && p.e2 !== p.e1 ? ' + ' + E2.nm : p.e2 ? ' dobrado' : '') + ' em ' + F.nm + (p.m ? ' com ' + MARCA3G[p.m].nm : '') + ', ' + TAMG[p.t].nm + '". ' + F.d + (p.m ? ' ' + MARCA3G[p.m].d : '');
}
function grim3() {
  if (G.grim3) return G.grim3;
  const M = (G.her2 && G.her2.magia) || {}, els = (M.elems || []).filter(e => ELX3[e]);
  for (const e of ['brasa', 'geada', 'seiva', 'faisca']) if (!els.includes(e)) els.push(e);
  const forms = (M.forms || []).filter(f => FORMA3G[f]); for (const f of ['dardo', 'onda', 'veu']) if (!forms.includes(f)) forms.push(f);
  if (!forms.includes('coro')) forms.push('coro'); if (!forms.includes('mina')) forms.push('mina');
  const mods = (M.mods || []).filter(m => MARCA3G[m]); if (!mods.includes('foco')) mods.push('foco');
  G.grim3 = { elems: els, forms, mods, fus: (M.fus || []).length > 0, tinta: ((G.her2 && G.her2.itens && G.her2.itens.tintaS) || 0) + 6, max: 6,
    paginas: [{ e1: 'brasa', f: 'dardo', t: 'm' }, { e1: 'faisca', f: 'onda', t: 'm' }, { e1: 'geada', f: 'coro', t: 'p' }, { e1: 'seiva', f: 'veu', t: 'm' }] };
  return G.grim3;
}
// área de uma página lançada na casa (x,y)
function areaPagina3(u, p, x, y) {
  const F = FORMA3G[p.f], r = TAMG[p.t].raio;
  if (F.coro) { const L = []; for (let j = -r - 1; j <= r + 1; j++) for (let i = -r - 1; i <= r + 1; i++) if ((i || j) && Math.abs(i) + Math.abs(j) <= r + 1 && dentro(u.x + i, u.y + j)) L.push([u.x + i, u.y + j]); return L; }
  if (F.linha) { const dx = Math.sign(x - u.x), dy = Math.sign(y - u.y), L = []; for (let i = 1; i <= 3 + r; i++) { const a = u.x + dx * i, b = u.y + dy * i; if (!dentro(a, b) || ['arvore', 'pedra'].includes(terreno(a, b))) break; L.push([a, b]); } return L; }
  if (F.salta || p.f === 'ancora' || p.f === 'chave') return [[x, y]];
  const L = [[x, y]]; if (r >= 1) L.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]); if (r >= 2) L.push([x + 1, y + 1], [x - 1, y - 1], [x + 1, y - 1], [x - 1, y + 1]);
  return L.filter(([a, b]) => dentro(a, b));
}
function podeLancar3(u, p, x, y) {
  const F = FORMA3G[p.f], d = ad(u, { x, y });
  if (F.coro) return x === u.x && y === u.y;
  if (F.linha) return d === 1;
  const max = F.alc[1] + (alt3(u.x, u.y) > alt3(x, y) ? 1 : 0) + (AR._ajuste ? 1 : 0);
  if (d < F.alc[0] || d > max) return false;
  if (F.visao && d > 1 && !AR._ajuste && !temVisao3(u, { x, y })) return false;
  if (F.aliado) { const o = unidadeEm(x, y); return o && o.lado === u.lado; }
  if (F.mina) return andavel(x, y);
  return true;
}
async function lancarPagina3(u, p, x, y, fator = 1, gratis = false) {
  const F = FORMA3G[p.f], M = p.m && MARCA3G[p.m], E1 = ELX3[p.e1], E2 = p.e2 && p.e2 !== p.e1 ? ELX3[p.e2] : null, nm = nomePagina3(p);
  if (!gratis) { const c = custoPagina3(p, u); u.ap -= c.ac; u.mp -= c.pm; }
  if (typeof dadoAcao6 === 'function' && !gratis) await dadoAcao6(u);
  u.dir = [Math.sign(x - u.x) || u.dir[0], Math.sign(y - u.y)]; u.st.atk = 16;
  AR.ultPagina = { p, u }; ambar3(8);
  num(u, nm.toUpperCase() + '!', E1.c); sfx('rune');
  const casas = areaPagina3(u, p, x, y);
  AR.fx.push({ k: 'sigilo', x: cxu(u), y: cyu(u) - 14, c: E1.c, c2: E2 ? E2.c : null, t: 0 }); await wait(16);
  if (F.mina) { for (const [a, b] of casas) { AR.minas = AR.minas || []; AR.minas.push({ x: a, y: b, p, u, ate: AR.rodada + 3, fator }); } falaArena(nm + ': o glifo fica no chão.'); await wait(10); return; }
  let pow = F.pow * TAMG[p.t].pow * (M && M.pow ? M.pow : 1) * (p.e2 ? (p.e2 === p.e1 ? 1.35 : 1.15) : 1) * fator * (p.q ? 1.08 : 1);
  if (F.aliado) {
    for (const [a, b] of casas) { const o = unidadeEm(a, b); if (!o || o.lado !== u.lado) continue; o.st.vela = 1; o.st.veu = { el: E1.tipo }; num(o, 'VÉU', E1.c);
      if (p.e1 === 'seiva' || p.e2 === 'seiva') { aplicarEst3(o, 'regen', 3); const h = Math.round(o.mhp * 0.12); o.hp = Math.min(o.mhp, o.hp + h); }
      if (p.e1 === 'ceu' || p.e2 === 'ceu') limparEst3(o); }
    AR.fx.push({ k: 'circ', casas, c: E1.c, t: 0 }); await wait(16); return;
  }
  AR.fx.push({ k: 'circ', casas, c: E1.c, t: 0 }); if (p.f === 'dardo' || p.f === 'ancora' || p.f === 'chave' || F.salta) { AR.fx.push({ k: 'proj', a: { x: cxu(u), y: cyu(u) - 10 }, b: { x: cx3(x), y: pyc(x, y) - 8 }, t: 0, c: E1.c }); await wait(8); }
  // terreno (com os dois elementos)
  for (const el of [p.e1, p.e2].filter(Boolean)) terrenoElem3(el, casas);
  // alvos
  const alvos = new Set(casas.map(([a, b]) => unidadeEm(a, b)).filter(o => o && o.hp > 0));
  if (p.e1 === 'faisca' || p.e2 === 'faisca') for (const o of aguaLigada3(casas)) alvos.add(o);
  let saltos = F.salta ? [0.65, 0.4] : [];
  const atingidos = [];
  for (const o of alvos) atingidos.push(o);
  for (let i = 0; i < atingidos.length; i++) {
    const o = atingidos[i];
    if (o.lado === u.lado) { if ((E1.cura || (E2 && E2.cura))) { const h = Math.round(o.mhp * 0.2 * TAMG[p.t].pow * fator); o.hp = Math.min(o.mhp, o.hp + h); num(o, '+' + h, '#8aff9a'); } if (E1.limpa || (E2 && E2.limpa)) limparEst3(o); continue; }
    if (E1.cura && !E2) { TIPO3 = 'seiva'; } else TIPO3 = E1.tipo;
    let v = calc3(u, o, pow * (E1.cura && !E2 ? 0.5 : 1) * (p.m === 'nome' && o.chefe ? 1.3 : 1), true);
    if (o.lado === 'p' && u.lado === 'e') v = await defesaAnel(o, v);
    dano(o, v, E1.c, {});
    if (p.m === 'dreno') { const h = Math.round(v * 0.3); u.hp = Math.min(u.mhp, u.hp + h); num(u, '+' + h, '#8aff9a'); }
    for (const E of [E1, E2].filter(Boolean)) efeitoElem3(u, o, E, x, y);
    if (p.f === 'ancora') aplicarEst3(o, 'enraizado', 1, 75);
    if (p.f === 'chave') aplicarEst3(o, 'quebrado', 2, 100);
    if (p.m === 'selo') aplicarEst3(o, 'selado', 1, 60);
    if (saltos.length && o.hp >= 0) { const prox = AR.u.filter(q => q.hp > 0 && q.lado !== u.lado && !atingidos.includes(q) && ad(q, o) <= 3).sort((a, b) => ad(a, o) - ad(b, o))[0]; if (prox) { const k = saltos.shift(); pow *= k / (pow ? 1 : 1); AR.fx.push({ k: 'proj', a: { x: cxu(o), y: cyu(o) - 8 }, b: { x: cxu(prox), y: cyu(prox) - 8 }, t: 0, c: E1.c }); atingidos.push(prox); } }
    await wait(5);
  }
  if (E1.curaGrupo || (E2 && E2.curaGrupo)) for (const o of AR.u) if (o.lado === u.lado && o.hp > 0) { const h = Math.round(o.mhp * 0.04); o.hp = Math.min(o.mhp, o.hp + h); }
  if (p.m === 'bandeira') for (const o of AR.u) if (o.lado === u.lado && o.hp > 0 && ad(o, u) <= 3) aplicarEst3(o, 'grito', 2, 100, true);
  if (p.m === 'eco' && fator === 1) (AR.ecos = AR.ecos || []).push({ p, u, x, y, rod: AR.rodada + 1 });
  TIPO3 = 'fisico'; await wait(14);
}
function efeitoElem3(u, o, E, x, y) {
  if (o.hp <= 0) return;
  if (E.st) aplicarEst3(o, E.st[0], E.st[1], E.st[2]);
  if (E.tipo === 'geada' && o.st.molhado) aplicarEst3(o, 'congelado', 1, 65);
  if (E.empurra) empurrarDe3(o, x === o.x && y === o.y ? u : { x, y });
  if (E.puxa && !(o.x === x && o.y === y)) puxarPara3(o, x, y);
  if (E.explode) for (const q of AR.u) if (q.hp > 0 && q !== o && q.lado === o.lado && ad(q, o) === 1) { dano(q, Math.round(o.mhp * 0.06 + u.atkM * 0.3), '#ff6a3a', { tag: 'EXPLOSÃO' }); }
}
function terrenoElem3(el, casas) {
  let msg = '';
  for (const [x, y] of casas) {
    const c = cel3(x, y), t = c.t;
    if ((el === 'brasa' || el === 'polvora') && (t === 'grama' || t === 'arvore')) { acender3(x, y); msg = 'O capim pega fogo!'; }
    if ((el === 'brasa' || el === 'polvora') && t === 'gelo') { c.t = 'agua'; AR.fx.push({ k: 'onda', x, y, t: 0 }); msg = 'O gelo derrete.'; }
    if (el === 'geada' && t === 'agua') { c.t = 'gelo'; msg = 'A água congela: virou chão.'; }
    if (el === 'geada' && (t === 'fogo' || c.fogoArv)) { c.t = c.fogoArv ? 'arvore' : 'queimada'; c.fogoArv = false; delete AR.fogo[x + ',' + y]; poeira3(cx3(x), pyc(x, y) - 4, 5, '#c8c8d0', { g: -0.03 }); msg = 'O fogo apaga com um chiado.'; }
    if (el === 'seiva' && t === 'queimada') { c.t = 'grama'; poeira3(cx3(x), pyc(x, y) - 2, 4, '#8aff9a', { g: -0.03 }); msg = 'O chão queimado rebrota.'; }
    const o = unidadeEm(x, y); if (o && el === 'geada' && t === 'agua') aplicarEst3(o, 'congelado', 1, 70);
  }
  if (msg) falaArena(msg);
}
function aguaLigada3(casas) {
  const agua = new Set(), fila = casas.filter(([x, y]) => terreno(x, y) === 'agua'), out = new Set();
  while (fila.length) { const [x, y] = fila.shift(), k = x + ',' + y; if (agua.has(k)) continue; agua.add(k); for (const [a, b] of vizinhos(x, y)) if (terreno(a, b) === 'agua') fila.push([a, b]); }
  for (const k of agua) { const [x, y] = k.split(',').map(Number); for (const [a, b] of vizinhos(x, y)) { const o = unidadeEm(a, b); if (o) out.add(o); } AR.fx.push({ k: 'raio', x, y, t: 0 }); }
  if (agua.size) falaArena('A faísca corre pela água!');
  for (const o of AR.u) if (o.hp > 0 && o.st.molhado && terreno(o.x, o.y) !== 'agua' && [...agua].some(k => { const [x, y] = k.split(',').map(Number); return ad(o, { x, y }) <= 1; })) out.add(o);
  return out;
}
function limparEst3(o) { for (const k of ['queimando', 'lento', 'congelado', 'tonto', 'sono', 'fraco', 'enraizado', 'quebrado', 'selado', 'caido']) o.st[k] = 0; num(o, 'LIMPO', '#fff0b0'); }
function empurrarDe3(o, de) { const dx = Math.sign(o.x - de.x), dy = Math.sign(o.y - de.y); if (!dx && !dy) return; const nx = o.x + (dx || 0), ny = o.y + (dx ? 0 : dy); if (andavel(nx, ny) && !unidadeEm(nx, ny) && alt3(nx, ny) - alt3(o.x, o.y) < 1) { o.x = nx; o.y = ny; num(o, 'EMPURRADO', '#d8f0e8'); if (terreno(nx, ny) === 'agua') aplicarEst3(o, 'molhado', 2); } else { dano(o, Math.round(o.mhp * 0.06), '#d8f0e8', { tag: 'BATIDA' }); } }
function puxarPara3(o, x, y) { const dx = Math.sign(x - o.x), dy = Math.sign(y - o.y), nx = o.x + (dx || 0), ny = o.y + (dx ? 0 : dy); if (andavel(nx, ny) && !unidadeEm(nx, ny)) { o.x = nx; o.y = ny; num(o, 'PUXADO', '#c890ff'); } }
// minas: explodem quando um inimigo entra ou começa a vez em cima; ecos repetem
async function checarMinas3(u) {
  if (!AR.minas) return;
  for (const mn of AR.minas.slice()) {
    if (AR.rodada > mn.ate) { AR.minas.splice(AR.minas.indexOf(mn), 1); continue; }
    if (u.x === mn.x && u.y === mn.y && u.lado !== mn.u.lado && u.hp > 0) {
      AR.minas.splice(AR.minas.indexOf(mn), 1); falaArena('O glifo explode!'); sfx('crit'); shake(6);
      const p = Object.assign({}, mn.p, { f: 'dardo' }); await lancarPagina3(mn.u, p, mn.x, mn.y, mn.fator * 1.3, true);
    }
  }
}
{ const _aa = andarAte; andarAte = async function (u, cam, custo) {
  u.andando = true;
  for (let i = 1; i < cam.length; i++) { await _aa.call(this, u, [cam[i - 1], cam[i]], i === 1 ? custo : 0); if (AR.minas && AR.minas.some(m => m.x === u.x && m.y === u.y)) { u.andando = false; await checarMinas3(u); if (u.hp <= 0) break; } }
  u.andando = false;
}; }
{ const _nr = novaRodada; novaRodada = function () {
  if (AR.ecos) { const ec = AR.ecos.filter(e => e.rod === AR.rodada + 1 || e.rod <= AR.rodada + 1); AR.ecos = []; (async () => { for (const e of ec) if (e.u.hp > 0) { falaArena('O eco volta: ' + nomePagina3(e.p)); await lancarPagina3(e.u, e.p, e.x, e.y, 0.5, true); } })(); }
  return _nr.apply(this, arguments);
}; }

// ---------- TÉCNICAS (as da T2, adaptadas à grade) ----------
// alc [min,max]; alvo: 'ini' | 'ali' | 'si' | 'casa'; area(u,x,y) -> casas; rec = recarga em rodadas; lv = nível em que aprende
const TEC3 = {
  // ---- BAÚ (forma de baú) ----
  mordidaGulosa: { quem: 'bau', lv: 5, nm: 'Mordida Gulosa', ac: 4, pm: 10, alc: [1, 1], alvo: 'ini', d: 'Mordida forte que devolve 1/3 do dano como vida.',
    run: async (u, o) => { const h0 = o.hp; await golpe(u, o, 1.1); const h = Math.round((h0 - o.hp) / 3); u.hp = Math.min(u.mhp, u.hp + h); num(u, '+' + h, '#8aff9a'); } },
  cuspeTralha: { quem: 'bau', lv: 9, nm: 'Cuspe de Tralha', ac: 4, pm: 12, alc: [2, 4], alvo: 'casa', reta: true, d: 'Cospe botão, meia e colher: 3 casas em leque. Pode deixar TONTO.',
    area: (u, x, y) => { const dx = Math.sign(x - u.x), dy = Math.sign(y - u.y); return [[x, y], dx ? [x, y - 1] : [x - 1, y], dx ? [x, y + 1] : [x + 1, y]].filter(([a, b]) => dentro(a, b)); },
    run: async (u, x, y, casas) => { AR.fx.push({ k: 'proj', a: { x: cxu(u), y: cyu(u) - 8 }, b: { x: cx3(x), y: pyc(x, y) - 6 }, t: 0, c: '#c8c0b0' }); await wait(8); for (const [a, b] of casas) { const o = unidadeEm(a, b); if (o && o.lado !== u.lado) { await golpe(u, o, 0.7, false, true); aplicarEst3(o, 'tonto', 1, 40); } } } },
  tampaRefletora: { quem: 'bau', lv: 13, nm: 'Tampa Refletora', ac: 2, pm: 12, rec: 3, alvo: 'si', d: 'Os 2 próximos golpes no baú saem pela metade e ele morde de volta.',
    run: async (u) => { u.st.reflete = 2; num(u, 'TAMPA REFLETORA', '#e8e0c8'); sfx('buff'); } },
  mastigar: { quem: 'bau', lv: 17, nm: 'Mastigar Escudo', ac: 5, pm: 18, alc: [1, 1], alvo: 'ini', d: 'Três mordidas; deixa QUEBRADO (-30 em todas as resistências).',
    run: async (u, o) => { for (let i = 0; i < 3 && o.hp > 0; i++) await golpe(u, o, 0.5); aplicarEst3(o, 'quebrado', 2, 100); } },
  bocaVao: { quem: 'bau', lv: 27, nm: 'Boca do Vão', ac: 6, pm: 30, rec: 4, alc: [1, 4], alvo: 'casa', d: 'Abre o Vão: PUXA todos os inimigos 3x3 para o centro e morde todos.',
    area: (u, x, y) => { const L = []; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) if (dentro(x + i, y + j)) L.push([x + i, y + j]); return L; },
    run: async (u, x, y, casas) => { AR.fx.push({ k: 'vao', x, y, t: 0 }); sfx('rune'); await wait(14); TIPO3 = 'vao'; for (const [a, b] of casas) { const o = unidadeEm(a, b); if (o && o.lado !== u.lado) { puxarPara3(o, x, y); await golpe(u, o, 1.0, true, true); } } TIPO3 = 'fisico'; } },
  marcaRuna: { quem: 'bau', evo: 'escriba', nm: 'Marca de Runa', ac: 2, pm: 12, alc: [1, 5], visao: true, alvo: 'ini', d: 'Escreve uma runa NO inimigo: MARCADO (magia +30%) por 3.',
    run: async (u, o) => { AR.fx.push({ k: 'proj', a: { x: cxu(u), y: cyu(u) - 10 }, b: { x: cxu(o), y: cyu(o) - 10 }, t: 0, c: '#c83a3a' }); await wait(8); aplicarEst3(o, 'marcado', 3); } },
  reescrever: { quem: 'bau', evo7: 'palimpsesto', nm: 'Reescrever', ac: 3, pm: 15, rec: 3, alc: [1, 4], visao: true, alvo: 'ini', d: 'Raspa a ficha do inimigo e escreve por cima: fraco a TODOS os elementos por 2.',
    run: async (u, o) => { AR.fx.push({ k: 'sigilo', x: cxu(o), y: cyu(o) - 14, c: '#ff7a6a', t: 0 }); sfx('rune'); await wait(14); aplicarEst3(o, 'reescrito', 2); aplicarEst3(o, 'marcado', 2, 100, true); o.st.revelado = 9; } },
  // ---- forma humana (Aro de Dentes) ----
  passoLigeiro: { quem: 'humano', nm: 'Passo Ligeiro', ac: 2, pm: 8, alvo: 'si', d: '+2 passos agora e o próximo golpe atravessa um fantasma.',
    run: async (u) => { u.ps += 2; u.st.esquiva = 1; num(u, 'PASSO LIGEIRO', '#e8f8ff'); } },
  maoFirme: { quem: 'humano', nm: 'Mão Firme', ac: 2, pm: 6, alc: [1, 1], alvo: 'ali', d: 'Segura a mão do aliado: tira os estados ruins e cura 12%.',
    run: async (u, o) => { limparEst3(o); const h = Math.round(o.mhp * 0.12); o.hp = Math.min(o.mhp, o.hp + h); num(o, '+' + h, '#8aff9a'); for (let i = 0; i < 6; i++) poeira3(cxu(o), cyu(o) - 12, 1, o.id === 'lume' ? '#ff9ab0' : '#ffd890', { g: -0.04 }); } },
  golpeADois: { quem: 'humano', nm: 'Golpe a Dois', ac: 4, pm: 15, rec: 2, alc: [1, 1], alvo: 'ini', d: 'Precisa de um aliado também colado no alvo: os dois batem juntos (x1 cada).',
    pode: (u, o) => AR.u.some(q => q.lado === 'p' && q !== u && q.hp > 0 && !q.invocada && corpo3(q, o)),
    run: async (u, o) => { const q = AR.u.find(q => q.lado === 'p' && q !== u && q.hp > 0 && !q.invocada && corpo3(q, o)); falaArena('Golpe a Dois!'); await golpe(u, o, 1); if (q && o.hp > 0) await golpe(q, o, 1); } },
  vaoDentes: { quem: 'humano', nm: 'Vão de Dentes', ac: 6, pm: 35, rec: 5, alc: [1, 5], visao: true, alvo: 'ini', d: 'SUPER: some num Vão, reaparece colado no alvo e fecha o aro (x2.2) + corte em volta.',
    run: async (u, o) => { const viz = vizinhos(o.x, o.y).filter(([a, b]) => andavel(a, b) && !unidadeEm(a, b))[0]; if (viz) { AR.fx.push({ k: 'vao', x: u.x, y: u.y, t: 0 }); await wait(10); u.x = viz[0]; u.y = viz[1]; AR.fx.push({ k: 'vao', x: u.x, y: u.y, t: 0 }); } shake(8); await golpe(u, o, 2.2); for (const q of AR.u) if (q.hp > 0 && q.lado !== u.lado && q !== o && ad(q, u) === 1) await golpe(u, q, 0.6); } },
  // ---- LUME ----
  cancao: { quem: 'lume', lv: 1, nm: 'Canção', ac: 4, pm: 14, alvo: 'si', d: 'Cura 25% de quem estiver a até 2 dela e tira Queimando e Lento.',
    run: async (u) => { sfx('heal'); for (const o of AR.u) if (o.lado === 'p' && o.hp > 0 && ad(o, u) <= 2) { const h = Math.round(o.mhp * 0.25); o.hp = Math.min(o.mhp, o.hp + h); o.st.queimando = 0; o.st.lento = 0; num(o, '+' + h, '#8aff9a'); poeira3(cxu(o), cyu(o) - 10, 5, '#ffe8a0', { g: -0.04 }); } await wait(20); } },
  velaGuia: { quem: 'lume', lv: 1, nm: 'Vela-guia', ac: 1, pm: 5, alc: [1, 7], alvo: 'ini', d: 'Ilumina um inimigo: mostra as resistências e fraquezas (LIDO).',
    run: async (u, o) => { AR.fx.push({ k: 'proj', a: { x: cxu(u), y: cyu(u) - 10 }, b: { x: cxu(o), y: cyu(o) - 10 }, t: 0, c: '#ffd060' }); await wait(8); o.st.revelado = 99; num(o, 'LIDO', '#ffd890'); } },
  acordar: { quem: 'lume', lv: 5, nm: 'Cantiga de Acordar', ac: 2, pm: 8, alc: [0, 3], alvo: 'ali', d: 'Tira tontura, frio, fogo, sono e molhado de um aliado.',
    run: async (u, o) => { limparEst3(o); o.st.molhado = 0; } },
  faiscaTripla: { quem: 'lume', lv: 13, nm: 'Faísca Tripla', ac: 4, pm: 14, alc: [2, 5], visao: true, alvo: 'ini', d: 'Três faíscas de luz num alvo (0.5 cada).',
    run: async (u, o) => { TIPO3 = 'luz'; for (let i = 0; i < 3 && o.hp > 0; i++) { AR.fx.push({ k: 'proj', a: { x: cxu(u), y: cyu(u) - 10 }, b: { x: cxu(o), y: cyu(o) - 10 }, t: 0, c: '#fff0a0' }); await wait(6); await golpe(u, o, 0.5, true, true); } TIPO3 = 'fisico'; } },
  ninar: { quem: 'lume', lv: 17, nm: 'Canção de Ninar', ac: 5, pm: 20, rec: 3, alc: [2, 5], alvo: 'casa', d: 'Os inimigos 3x3 testam Tenacidade ou DORMEM (acordam ao levar dano).',
    area: (u, x, y) => { const L = []; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) if (dentro(x + i, y + j)) L.push([x + i, y + j]); return L; },
    run: async (u, x, y, casas) => { AR.fx.push({ k: 'circ', casas, c: '#b0a0ff', t: 0 }); await wait(14); for (const [a, b] of casas) { const o = unidadeEm(a, b); if (o && o.lado !== u.lado) aplicarEst3(o, 'sono', 2, 70); } } },
  lamento: { quem: 'lume', lv: 9, nm: 'Lamento', ac: 4, pm: 16, alc: [1, 5], alvo: 'casa', d: 'Luz leve em cruz e os inimigos ficam ENFRAQUECIDOS (-40% no próximo golpe).',
    area: (u, x, y) => [[x, y], [x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]].filter(([a, b]) => dentro(a, b)),
    run: async (u, x, y, casas) => { TIPO3 = 'luz'; AR.fx.push({ k: 'circ', casas, c: '#c8c0ff', t: 0 }); for (const [a, b] of casas) { const o = unidadeEm(a, b); if (o && o.lado !== u.lado) { await golpe(u, o, 0.4, true, true); aplicarEst3(o, 'fraco', 2, 75); } } TIPO3 = 'fisico'; } },
  coroVelas: { quem: 'lume', lv: 22, nm: 'Coro de Velas', ac: 5, pm: 22, rec: 4, alvo: 'si', d: 'Uma VELA para cada aliado a até 3: metade do próximo golpe.',
    run: async (u) => { for (const o of AR.u) if (o.lado === 'p' && o.hp > 0 && ad(o, u) <= 3) { o.st.vela = 1; num(o, 'VELA', '#ffd890'); } sfx('buff'); } },
  aurora: { quem: 'lume', lv: 27, nm: 'Aurora', ac: 6, pm: 40, rec: 5, alvo: 'si', d: 'O céu amanhece: luz em todos os inimigos a até 6 e cura 20% do grupo.',
    run: async (u) => { TIPO3 = 'luz'; shake(6); for (const o of AR.u.slice()) if (o.hp > 0 && o.lado !== u.lado && ad(o, u) <= 6) await golpe(u, o, 0.9, true, true); for (const o of AR.u) if (o.lado === 'p' && o.hp > 0) { const h = Math.round(o.mhp * 0.2); o.hp = Math.min(o.mhp, o.hp + h); num(o, '+' + h, '#8aff9a'); } TIPO3 = 'fisico'; } },
  // ---- RITA ----
  investida: { quem: 'rita', lv: 5, nm: 'Investida', ac: 4, pm: 8, alc: [1, 1], alvo: 'ini', d: 'Escudo na frente: golpe que EMPURRA 1 casa e pode derrubar (CAÍDO). Colisão dói.',
    run: async (u, o) => { await golpe(u, o, 0.9); if (o.hp > 0) { await empurrar(u, o); aplicarEst3(o, 'caido', 1, 55); } } },
  escudoErguido: { quem: 'rita', lv: 9, nm: 'Escudo Erguido', ac: 2, pm: 6, alc: [1, 1], alvo: 'ali', d: 'Fica na frente de um aliado: metade do próximo golpe nele (como o Guardar).',
    run: async (u, o) => { o.st.vela = 1; num(o, 'ESCUDO', '#e8e0c8'); sfx('guard'); } },
  lancaAtravessada: { quem: 'rita', lv: 13, nm: 'Lança Atravessada', ac: 4, pm: 10, alc: [1, 1], alvo: 'casa', d: 'Estocada que atravessa 3 casas em linha (x1.2).',
    area: (u, x, y) => { const dx = Math.sign(x - u.x), dy = Math.sign(y - u.y), L = []; for (let i = 1; i <= 3; i++) { const a = u.x + dx * i, b = u.y + dy * i; if (!dentro(a, b) || ['arvore', 'pedra'].includes(terreno(a, b))) break; L.push([a, b]); } return L; },
    run: async (u, x, y, casas) => { for (const [a, b] of casas) { const o = unidadeEm(a, b); if (o && o.lado !== u.lado) await golpe(u, o, 1.2, false, ad(o, u) > 1); } } },
  contraGolpe: { quem: 'rita', lv: 17, nm: 'Contragolpe', ac: 2, pm: 6, rec: 2, alvo: 'si', d: 'Postura: revida os 2 próximos golpes corpo a corpo.',
    run: async (u) => { u.st.contra = 2; num(u, 'EM GUARDA', '#ffb0a0'); } },
  grito: { quem: 'rita', lv: 22, nm: 'Grito de Guerra', ac: 3, pm: 10, rec: 3, alvo: 'si', d: 'Aliados a até 3 batem +20% por 2 rodadas.',
    run: async (u) => { shake(4); for (const o of AR.u) if (o.lado === 'p' && o.hp > 0 && ad(o, u) <= 3) aplicarEst3(o, 'grito', 2); } },
  golpePedagio: { quem: 'rita', lv: 27, nm: 'Golpe do Pedágio', ac: 6, pm: 20, rec: 4, alc: [2, 4], alvo: 'ini', d: 'Salta (por cima de tudo) e desce com a lança: x1.8 no alvo, x0.6 em volta, derruba.',
    run: async (u, o) => { const viz = vizinhos(o.x, o.y).filter(([a, b]) => andavel(a, b) && !unidadeEm(a, b)).sort((p, q) => ad({ x: p[0], y: p[1] }, u) - ad({ x: q[0], y: q[1] }, u))[0]; if (viz) { const x0 = cxu(u), y0 = cyu(u); u.x = viz[0]; u.y = viz[1]; const x1 = cxu(u), y1 = cyu(u); for (let f = 0; f < 12; f++) { const k = 1 - (f + 1) / 12; u.anim.dx = (x0 - x1) * k; u.anim.dy = (y0 - y1) * k - Math.sin((f + 1) / 12 * Math.PI) * 18; await wait(1); } u.anim.dx = u.anim.dy = 0; } shake(9); poeira3(cxu(o), cyu(o), 12, '#c8a878', { v: 1.4 }); await golpe(u, o, 1.8); aplicarEst3(o, 'caido', 1, 70); for (const q of AR.u) if (q.hp > 0 && q.lado !== u.lado && q !== o && ad(q, o) === 1) await golpe(u, q, 0.6, false, true); } }
};
function tecsDe3(u) {
  const lv = u.lv || 30, H = G.her2 || {}, evo = H.evo3 || 'escriba', evo7 = H.evo7 || 'palimpsesto', L = [];
  for (const [k, T] of Object.entries(TEC3)) {
    if (T.quem === 'humano') { if (u.humano) L.push(k); continue; }
    if (u.humano && T.quem === 'bau' && !T.sinc && !T.humanoTb) continue;   /* domador (sinc) e Tesouro valem nas duas formas */
    if (T.quem !== u.id) continue;
    if (T.lv && lv < T.lv) continue; if (T.evo && evo !== T.evo) continue; if (T.evo7 && evo7 !== T.evo7) continue;
    L.push(k);
  }
  return L;
}
function podeTec3(u, T, x, y) {
  const d = ad(u, { x, y });
  if (T.alvo === 'si') return x === u.x && y === u.y;
  const [mn, mx] = T.alc || [1, 1], max = mx + (mx > 1 && alt3(u.x, u.y) > alt3(x, y) ? 1 : 0);
  if (d < mn || d > max) return false;
  if (T.reta && u.x !== x && u.y !== y) return false;
  if (d === 1 && Math.abs(alt3(u.x, u.y) - alt3(x, y)) > 1) return false;
  if (T.visao && d > 1 && !temVisao3(u, { x, y })) return false;
  const o = unidadeEm(x, y);
  if (T.alvo === 'ini') return !!(o && o.lado !== u.lado && (!T.pode || T.pode(u, o)));
  if (T.alvo === 'ali') return !!(o && o.lado === u.lado && !o.invocada);
  return true;
}
async function usarTec3(u, k) {
  const T = TEC3[k];
  let x = u.x, y = u.y;
  if (T.alvo !== 'si') {
    AR.alcVis = (a, b) => { const d = ad(u, { x: a, y: b }); const [mn, mx] = T.alc || [1, 1]; return d >= mn && d <= mx + 1; };
    AR.areaPrev = T.area ? ((a, b) => podeTec3(u, T, a, b) ? T.area(u, a, b) : []) : null;
    const c = await escolherCasa(u, (a, b) => podeTec3(u, T, a, b), T.alvo === 'ali' ? '#8fe3d8' : '#ff6a6a');
    AR.alcVis = AR.areaPrev = null; if (!c) return false; x = c.x; y = c.y;
  }
  u.ap -= T.ac; u.mp -= T.pm || 0; if (T.rec) (u.rec = u.rec || {})[k] = T.rec + 1;
  u.dir = [Math.sign(x - u.x) || u.dir[0], Math.sign(y - u.y)]; u.st.atk = 14;
  num(u, T.nm.toUpperCase(), '#ffe8b0'); await wait(6);
  if (typeof dadoAcao6 === 'function') await dadoAcao6(u);
  try { if (T.area) await T.run(u, x, y, T.area(u, x, y)); else if (T.alvo === 'si') await T.run(u); else if (T.alvo === 'casa') await T.run(u, x, y); else await T.run(u, unidadeEm(x, y)); } finally { if (AR) AR.acao6 = null; }
  return true;
}

// ---------- A VOZ DE ÂMBAR (a moça, modelo Ciel: age pelo baú, nunca sozinha) ----------
const mocaT3 = () => !!(G.nomeMoca);
function ambar3(n) { if (!AR || !mocaT3()) return; const a0 = AR.ambar || 0; AR.ambar = Math.min(100, a0 + n); if (a0 < 100 && AR.ambar >= 100) { const b = AR.u.find(q => q.id === 'bau'); if (b) num(b, 'ÂMBAR!', '#ffd890'); sfx('rune'); } }
async function menuAmbar3(u) {
  const ops = [
    { k: 'eco', label: 'Eco de Página', d: '[Eu relanço a última página. De graça. Com gosto.] Repete o último círculo do grupo, inteiro, sem gastar ação nem PM.', disabled: !AR.ultPagina },
    { k: 'leitura', label: 'Leitura Total', d: '[Eu leio todo mundo.] Todos os inimigos ficam LIDOS e QUEBRADOS (-30 em tudo) por 2.' },
    { k: 'ajuste', label: 'Ajuste Fino', d: '[Eu corrijo você.] O grupo perde os estados ruins e cura 15%. E o próximo círculo ignora visão e alcança +1.' }];
  const i = await list({ x: mx3(u), y: 46, w: 124, title: 'Âmbar (não gasta a vez)', items: ops, desc: n => ops[n].d, descY: 196 });
  if (i < 0 || ops[i].disabled) return;
  AR.ambar = 0; sfx('rune');
  const k = ops[i].k;
  if (k === 'eco') { const { p, u: q } = AR.ultPagina; await say('[Página relida.]', 'sis'); const alvo = await escolherCasa(q, (x, y) => podeLancar3(q, p, x, y), ELX3[p.e1].c); if (alvo) await lancarPagina3(q, p, alvo.x, alvo.y, 1, true); }
  if (k === 'leitura') { await say('[Todos lidos. Os pontos fracos estão em vermelho. De nada.]', 'sis'); for (const o of AR.u) if (o.lado === 'e' && o.hp > 0) { o.st.revelado = 99; aplicarEst3(o, 'quebrado', 2); } }
  if (k === 'ajuste') { await say('[Ajustado. Respira.]', 'sis'); AR._ajuste = true; for (const o of AR.u) if (o.lado === 'p' && o.hp > 0) { limparEst3(o); const h = Math.round(o.mhp * 0.15); o.hp = Math.min(o.mhp, o.hp + h); } }
}

// ---------- o GRIMÓRIO na luta ----------
async function menuGrimorio3(u) {
  const Gm = grim3();
  if (u.st.selado) { falaArena(u.nome + ' está SELADO: sem magia nesta vez.'); return; }
  const its = Gm.paginas.map(p => { const c = custoPagina3(p, u); return { p, label: nomePagina3(p), right: c.ac + 'AÇ ' + c.pm + 'PM', disabled: u.ap < c.ac || u.mp < c.pm, d: descPagina3(p) }; });
  its.push({ k: 'nova', label: '+ Escrever página', right: '1 tinta 2AÇ', disabled: Gm.tinta <= 0 || u.ap < 2, d: 'Monta um círculo novo: sigilo (elemento), sinais (forma), marca e tamanho. Gasta 1 tinta (' + Gm.tinta + ') e 2 de ação. Máximo ' + Gm.max + ' páginas.' });
  const i = await list({ x: mx3(u), y: 46, w: 130, maxVis: 8, title: 'Grimório', items: its, desc: n => its[n].d, descY: 196 });
  if (i < 0) return;
  if (its[i].k === 'nova') { const p = await escreverPagina3(u); if (p) { u.ap -= 2; Gm.tinta--; if (Gm.paginas.length >= Gm.max) Gm.paginas.shift(); Gm.paginas.push(p); falaArena('Página nova: ' + nomePagina3(p)); } return; }
  if (its[i].disabled) return;
  const p = its[i].p, F = FORMA3G[p.f];
  if (F.coro) { await lancarPagina3(u, p, u.x, u.y); AR._ajuste = false; return; }
  AR.alcVis = (x, y) => { const d = ad(u, { x, y }); return d >= F.alc[0] && d <= F.alc[1] + 1; };
  AR.areaPrev = (x, y) => podeLancar3(u, p, x, y) ? areaPagina3(u, p, x, y) : [];
  const alvo = await escolherCasa(u, (x, y) => podeLancar3(u, p, x, y), ELX3[p.e1].c);
  AR.alcVis = AR.areaPrev = null; if (!alvo) return;
  await lancarPagina3(u, p, alvo.x, alvo.y); AR._ajuste = false;
}
async function escreverPagina3(u) {
  const Gm = grim3(), p = { t: 'm' };
  const e = await list({ x: mx3(u), y: 46, w: 124, title: 'Sigilo (elemento)', items: Gm.elems.map(k => ({ label: ELX3[k].nm })), desc: n => descElem3(Gm.elems[n]), descY: 196 }); if (e < 0) return null; p.e1 = Gm.elems[e];
  if (Gm.fus) { const L = [{ label: '(sem fusão)' }, ...Gm.elems.map(k => ({ label: (k === p.e1 ? 'Dobrar ' : '+ ') + ELX3[k].nm }))]; const e2 = await list({ x: mx3(u), y: 46, w: 124, title: 'Segundo sigilo', items: L, desc: n => n ? (Gm.elems[n - 1] === p.e1 ? 'DOBRADO: +35% de força, 40% mais caro.' : 'FUSÃO: os dois efeitos, +15% de força, 40% mais caro.') : 'Um sigilo só.', descY: 196 }); if (e2 > 0) p.e2 = Gm.elems[e2 - 1]; }
  const f = await list({ x: mx3(u), y: 46, w: 124, title: 'Sinais (forma)', items: Gm.forms.map(k => ({ label: FORMA3G[k].nm })), desc: n => FORMA3G[Gm.forms[n]].d, descY: 196 }); if (f < 0) return null; p.f = Gm.forms[f];
  const ms = [null, ...Gm.mods]; const m = await list({ x: mx3(u), y: 46, w: 124, title: 'Marca', items: ms.map(k => ({ label: k ? MARCA3G[k].nm : '(sem marca)' })), desc: n => ms[n] ? MARCA3G[ms[n]].d : 'Sem modificador.', descY: 196 }); if (m < 0) return null; p.m = ms[m] || null;
  const ts = ['p', 'm', 'g']; const t = await list({ x: mx3(u), y: 46, w: 124, title: 'Tamanho', items: ts.map(k => ({ label: TAMG[k].nm })), desc: n => ['P: -20% de força, 30% mais barato, 1 ação a menos; área menor.', 'M: o padrão.', 'G: +25% de força, 40% mais caro, 1 ação a mais; área maior.'][n], descY: 196 }); if (t < 0) return null; p.t = ts[t];
  await say('* A pena risca o círculo: ' + nomePagina3(p) + '. ' + descPagina3(p));
  return p;
}
function descElem3(k) { const E = ELX3[k]; const st = E.st ? ' ' + EST3[E.st[0]].nm + ' (' + E.st[2] + '% antes da Tenacidade).' : ''; return E.nm + ': dano de ' + TIPOS3[E.tipo === 'puro' ? 'fisico' : E.tipo] + '.' + st + (E.cura ? ' Cura aliados na área.' : '') + (E.empurra ? ' Empurra.' : '') + (E.puxa ? ' Puxa para o centro.' : '') + (E.explode ? ' Explode em volta.' : '') + (E.limpa ? ' Limpa os aliados.' : '') + (k === 'brasa' ? ' Queima capim.' : k === 'geada' ? ' Congela água.' : k === 'faisca' ? ' Corre pela água.' : ''); }

// ---------- forma humana na luta ----------
async function virarForma3(u) {
  u.humano = !u.humano; G.humano3 = u.humano;
  AR.fx.push({ k: 'solta', x: u.x, y: u.y, t: 0 }); sfx('rune'); poeira3(cxu(u), cyu(u) - 12, 14, '#ffd870', { g: -0.04 });
  if (u.humano) { u.atkF += 6; u.defF -= 6; u.vel += 2; u.spr = sprHumano3; falaArena(G.name + ' acende a Runa do Rosto: forma humana.'); }
  else { u.atkF -= 6; u.defF += 6; u.vel -= 2; u.spr = sprBau3; falaArena(G.name + ' volta a ser baú.'); }
  if (u.armaT6 && u.armaT6.base9) u.armaT6.pow = +(u.armaT6.base9 * (u.humano ? 1.35 : 1)).toFixed(2);
  await wait(16);
}
ARMA3.bauH = { nm: 'Aro de Dentes', min: 1, max: 1, forma: 'largo', pow: 1.15 };
{ const _ad = armaDe; armaDe = u => u.humano ? ARMA3.bauH : _ad(u); }

// ---------- a ANÁLISE (Leitura): ficha de qualquer unidade ----------
async function analisar3(u) {
  const c = await escolherCasa(u, (x, y) => !!unidadeEm(x, y), '#ffd890'); if (!c) return;
  const o = unidadeEm(c.x, c.y), lido = o.lado === 'p' || o.st.revelado;
  const L = [o.nome + (o.lado === 'e' ? '' : '') + '   PV ' + o.hp + '/' + o.mhp + '  PM ' + Math.floor(o.mp || 0),
    'Passos ' + (PASSOS3[o.humano ? 'bauH' : o.id] || o.psMax) + '  Vel ' + o.vel + '  Ten ' + o.ten + '  Des ' + o.des,
    'Resist.: ' + (lido ? Object.keys(TIPOS3).map(t => { const r = resDe3(o, t); return r ? TIPOS3[t] + ' ' + (r > 0 ? '+' : '') + r : null; }).filter(Boolean).join(', ') || 'nenhuma' : '? (use Vela-guia ou Leitura)'),
    'Estados: ' + (Object.keys(EST3).filter(k => o.st[k] && k !== 'revelado').map(k => EST3[k].nm).join(', ') || 'nenhum'),
    'Chance de estado nele: ' + chanceEstado3(o, 60) + '% (base 60)'];
  await panel(L, { title: 'Leitura', x: -OXW() + 8, y: 60, w: Math.min(W - 16, 330) });
}

// ---------- o MENU da vez (substitui o da v0.2) ----------
async function menuVez3(u) {
  if (AR.fimFeito) return;
  const A = armaDe(u), tecs = tecsDe3(u).filter(k => !u.invocada);
  const itens = [];
  itens.push({ k: 'andar', label: 'Andar', right: u.ps + '/' + (u.psMax || u.ps) + ' passos', disabled: u.ps <= 0, d: 'Limite por vez: ' + (u.psMax || u.ps) + ' passos. Subir degrau custa +1. Sair do lado de inimigo custa +1 por inimigo (TRAVAR), mas escapar pelas COSTAS dele é de graça.' });
  itens.push({ k: 'golpe', label: A.nm, right: '3 AÇ', disabled: u.ap < 3, d: A.nm + ': alcance ' + (A.min === A.max ? A.max : A.min + '-' + A.max) + (A.reta ? ' (reto)' : '') + ', ' + { unico: 'um alvo', perfura: 'atravessa', largo: 'varre 3 casas' }[A.forma] + '. Costas +30%, lado +12%, de cima +15%.' });
  if (tecs.length) itens.push({ k: 'tec', label: 'Técnicas', right: tecs.length + '', d: 'As técnicas de ' + u.nome + ' (as da T2, agora na grade). Algumas têm RECARGA.' });
  if (!u.invocada && u.id === 'bau') itens.push({ k: 'grim', label: 'Grimório', right: grim3().paginas.length + ' pág', disabled: !!u.st.selado, d: 'Os CÍRCULOS da T2: páginas montadas com sigilo, sinais, marca e tamanho. As páginas se escrevem FORA da luta (menu do vale > Grimório).' });
  if (u.id === 'bau') {
    if (!u.humano) {
      itens.push({ k: 'engolir', label: 'Engolir', right: '4 AÇ', disabled: u.ap < 4, d: 'Engole inimigo vizinho FRACO (40% ou menos, capturável).' });
      itens.push({ k: 'soltar', label: 'Soltar', right: '3 AÇ', disabled: u.ap < 3 || !podeSoltar3(), d: 'Solta uma criatura a até 2 casas (em campo ' + emCampo3().length + '/' + controle3(u) + '; prontas ' + criaturasLivres3().length + '). Ela age logo depois do baú e tem golpes próprios.' });
      itens.push({ k: 'guardar', label: 'Guardar', right: '2 AÇ', disabled: u.ap < 2, d: 'Aliado vizinho leva metade do dano até a próxima vez do baú.' });
    }
    itens.push({ k: 'dobra', label: 'Dobra do Vão', right: '4 AÇ 8 PM', disabled: u.ap < 4 || u.mp < 8, d: 'Reaparece numa casa livre a até 5, sem travar e ignorando degraus.' });
    itens.push({ k: 'forma', label: u.humano ? 'Virar baú' : 'Virar gente', right: '2 AÇ', disabled: u.ap < 2, d: u.humano ? 'Volta a ser baú: Engolir, Soltar, Guardar e as mordidas.' : 'Forma humana: Aro de Dentes (varre 3 casas), +1 passo, +ATQ, -DEF; técnicas Passo Ligeiro, Mão Firme, Golpe a Dois e o SUPER Vão de Dentes.' });
    if (mocaT3()) itens.push({ k: 'ambar', label: 'Âmbar', right: Math.floor(AR.ambar || 0) + '/100', disabled: (AR.ambar || 0) < 100, d: 'A Voz de Âmbar (' + G.nomeMoca + ') age junto, sem gastar a vez. Barra enche com golpes e dano. Passivas: páginas -20% PM; 1 vez por luta um aliado que cairia fica com 1.' });
  }
  if (!u.invocada) itens.push({ k: 'item', label: 'Itens', right: Object.values(itens3()).reduce((a, b) => a + b, 0) + '', d: 'Frasco de Âmbar, Tinta Azul e Pena de Fênix? (os da T2). Em você ou num aliado colado. 2 de ação.' });
  if (u.id === 'bau' && !u.invocada) itens.push({ k: 'ler', label: 'Analisar', d: 'Avaliar (o Catálogo, agora a voz de âmbar): ficha de qualquer um, com vida, passos, resistências (inimigos só depois de LIDOS), estados e a chance de pegar estados. Não gasta a vez.' });
  itens.push({ k: 'fim', label: 'Encerrar vez', d: 'Passa a vez.' });
  const i = await list({ x: mx3(u), y: 46, w: 124, maxVis: 10, title: u.nome + '  AÇ ' + u.ap + ' · PM ' + Math.floor(u.mp), items: itens, desc: n => itens[n] && itens[n].d, descY: 196 });
  if (i < 0) return menuVez3(u);
  const k = itens[i].k;
  if (k === 'fim') return proximaVez();
  if (k === 'andar') { const D = alcance(u); const alvo = await escolherCasa(u, (x, y) => D[x + ',' + y] && !(x === u.x && y === u.y), '#5ab0ff'); if (alvo) { await andarAte(u, caminho(D, alvo.x, alvo.y), D[alvo.x + ',' + alvo.y].c); } return depoisAcao(u); }
  if (k === 'golpe') { AR.alcVis = (x, y) => podeAtingir3(u, x, y, A); AR.areaPrev = (x, y) => podeAtingir3(u, x, y, A) ? areaAtaque3(u, x, y, A) : [];
    const a = await escolherCasa(u, (x, y) => { const o = unidadeEm(x, y); return o && o.lado !== u.lado && podeAtingir3(u, x, y, A); }, '#ff6a6a');
    AR.alcVis = AR.areaPrev = null; if (a) { u.ap -= 3; await ataque3(u, a.x, a.y); if (u.escriba && !u.humano) { u.mp = Math.min(u.mmp, u.mp + 6); } ambar3(6); } return depoisAcao(u); }
  if (k === 'tec') {
    const L = tecs.map(t => { const T = TEC3[t], r = (u.rec || {})[t] || 0; return { t, label: T.nm, right: r ? 'recarga ' + r : T.ac + 'AÇ' + (T.pm ? ' ' + T.pm + 'PM' : ''), disabled: r > 0 || u.ap < T.ac || u.mp < (T.pm || 0), d: T.d + (T.alc ? ' Alcance ' + T.alc[0] + '-' + T.alc[1] + (T.visao ? ', precisa de visão' : '') + '.' : '') + (T.rec ? ' Recarga ' + T.rec + '.' : '') }; });
    const j = await list({ x: mx3(u), y: 46, w: 136, maxVis: 8, title: 'Técnicas', items: L, desc: n => L[n].d, descY: 196 });
    if (j >= 0 && !L[j].disabled) await usarTec3(u, L[j].t);
    return depoisAcao(u);
  }
  if (k === 'item') { await menuItens3(u); return depoisAcao(u); }
  if (k === 'grim') { await menuGrimorio3(u); return depoisAcao(u); }
  if (k === 'forma') { u.ap -= 2; await virarForma3(u); u.psMax = u.humano ? 4 : 3; u.ps = Math.min(u.ps + (u.humano ? 1 : 0), u.psMax); return depoisAcao(u); }
  if (k === 'ambar') { await menuAmbar3(u); return depoisAcao(u); }
  if (k === 'ler') { await analisar3(u); return menuVez3(u); }
  if (k === 'engolir') { const a = await escolherCasa(u, (x, y) => { const o = unidadeEm(x, y); return o && o.lado === 'e' && corpo3(o, u); }, '#ffd890'); if (a) { u.ap -= 4; await engolir(u, unidadeEm(a.x, a.y)); ambar3(12); } return depoisAcao(u); }
  if (k === 'soltar') { const a = await escolherCasa(u, (x, y) => ad({ x, y }, u) === 1 && andavel(x, y) && !unidadeEm(x, y), '#ffd890'); if (a) { u.ap -= 3; await soltar(u, a.x, a.y); } return depoisAcao(u); }
  if (k === 'guardar') { const a = await escolherCasa(u, (x, y) => { const o = unidadeEm(x, y); return o && o.lado === 'p' && o !== u && ad(o, u) === 1; }, '#8fe3d8'); if (a) { u.ap -= 2; const o = unidadeEm(a.x, a.y); o.st.coberto = u; u.st.guarda = 1; falaArena(u.nome + ' cobre ' + o.nome + '.'); sfx('item'); } return depoisAcao(u); }
  if (k === 'dobra') { const a = await escolherCasa(u, (x, y) => ad({ x, y }, u) <= 5 && ad({ x, y }, u) > 0 && andavel(x, y) && !unidadeEm(x, y), '#c890ff'); if (a) { u.ap -= 4; u.mp -= 8; await dobra(u, a.x, a.y); await checarMinas3(u); } return depoisAcao(u); }
  return menuVez3(u);
}
// travar à moda Wakfu: escapar pelas COSTAS do inimigo é de graça; destreza bem maior que a tenacidade dele também
travados = function (u, x, y) {
  return inimigosDe(u).filter(o => { if (!corpo3(o, { x, y })) return false; const v = [x - o.x, y - o.y]; if (v[0] * o.dir[0] + v[1] * o.dir[1] < 0) return false; if ((u.des || 8) >= (o.ten || 8) * 2) return false; return true; }).length;
};
depoisAcao = async function (u) { if (checarFim()) return; if (u.hp <= 0) return proximaVez(); if (u.ap <= 0 && u.ps <= 0) return proximaVez(); return menuVez(u); };

// ---------- ANIMAÇÃO DE CAMINHADA NA LUTA ----------
// arte nova (baú, forma humana, Lume): quadros de andar por direção; arte antiga (Rita, inimigos): pulinho de passo.
function dirNome3(u) { return u.dir[1] < 0 && !u.dir[0] ? 'costas' : u.dir[1] > 0 && !u.dir[0] ? 'frente' : 'lado'; }
function sprHumano3(t, st, u) {
  if (!IA3ok) return sprBau3(t, st, u);
  if (st === 'atk') return iaq('h_ataque', 4 + Math.floor((16 - (u ? u.st.atk : 0)) / 4));
  const d = u ? dirNome3(u) : 'frente';
  if (u && u.andando) return d === 'lado' ? iaq('h_andar_lado', Math.floor(t / 5)) : d === 'costas' ? iaq('h_andar_costas', Math.floor(t / 5)) : iaq('h_andar_frente', Math.floor(t / 7));
  return d === 'lado' ? iaq('h_lado', 0) : d === 'costas' ? iaq('h_costas', 0) : iaq('h_frente_p', 0);
}
{ const _sb = sprBau3; sprBau3 = function (t, st, u) {
  if (!bauIA3() || !u) return _sb(t, st, u);
  if (st === 'atk' || st === 'hit') return _sb(t, st, u);
  const d = dirNome3(u);
  if (u.andando) return iaq('b_' + (d === 'lado' ? 'lado' : d) + '_andar', Math.floor(t / 4));
  return iaq('b_' + d, Math.floor(t / 16));
}; }
{ const _sl = sprLume3; sprLume3 = function (t, st, u) {
  if (!IA3ok || !u) return _sl(t, st, u);
  if (st === 'atk') return _sl(t, st, u);
  const d = dirNome3(u);
  if (u.andando) return iaq('l_andar_lado', Math.floor(t / 5));
  return d === 'lado' ? iaq('l_lado', 0) : d === 'costas' ? iaq('l_costas', 0) : iaq('l_frente', 0);
}; }
// para que lado o desenho olha de fábrica (para espelhar certo)
function olhaEsq3(c, u) { if (c && c._esq !== undefined) return c._esq; return u.lado === 'e'; }

{ const _nu = novaUnidade; novaUnidade = function (base, lado, x, y) {
  const u = _nu(base, lado, x, y); u.rec = {};
  u.ps = u.psMax = PASSOS3[u.id] || base.ps || 3;
  u.walkArt = typeof IA3ok !== 'undefined' && IA3ok && ((u.id === 'bau' && bauIA3()) || u.id === 'lume');
  if (u.id === 'bau' && lado === 'p' && !u.invocada) u.escriba = ((G.her2 || {}).evo3 || 'escriba') === 'escriba';
  return u;
}; }

// ---------- ITENS (os da T2: Frasco de Âmbar, Tinta Azul, Pena de Fênix?) ----------
const ITEM3 = {
  frasco: { nm: 'Frasco de Âmbar', d: 'Cura 45% da vida e apaga o fogo de você ou de um aliado colado.', alvo: 'vivo' },
  tinta: { nm: 'Tinta Azul', d: 'Devolve 30 PM a você ou a um aliado colado.', alvo: 'vivo' },
  pluma: { nm: 'Pena de Fênix?', d: 'Levanta um aliado caído a até 2 casas (o corpo fica marcado com uma pena dourada), com 30% da vida. É uma pena de galinha dourada.', alvo: 'caido' }
};
function itens3() {
  if (G.itens3) return G.itens3;
  const H = (G.her2 && G.her2.itens) || {};
  G.itens3 = { frasco: Math.max(3, H.frasco || 0), tinta: Math.max(2, H.tinta || 0), pluma: Math.max(1, H.pluma || 0) };
  return G.itens3;
}
const caidoEm3 = (x, y) => AR.u.find(o => o.hp <= 0 && !o.capturado && o.lado === 'p' && !o.invocada && o.x === x && o.y === y);
async function menuItens3(u) {
  const I = itens3(), ks = Object.keys(ITEM3);
  const L = ks.map(k => ({ k, label: ITEM3[k].nm, right: 'x' + (I[k] || 0), disabled: !(I[k] > 0) || u.ap < 2, d: ITEM3[k].d + ' Custa 2 de ação.' }));
  const i = await list({ x: mx3(u), y: 46, w: 136, title: 'Itens', items: L, desc: n => L[n].d, descY: 196 });
  if (i < 0 || L[i].disabled) return;
  const k = L[i].k, T = ITEM3[k];
  const rr = T.alvo === 'caido' ? 2 : 1;
  if (T.alvo === 'caido' && !AR.u.some(o => o.hp <= 0 && !o.capturado && o.lado === 'p' && !o.invocada && ad(u, o) <= 2)) { falaArena('Ninguém caído a até 2 casas. O corpo fica marcado com uma pena dourada: chegue mais perto.'); sfx('cancel'); return; }
  const ok = (x, y) => ad(u, { x, y }) <= rr && (T.alvo === 'caido' ? !!caidoEm3(x, y) : (() => { const o = unidadeEm(x, y); return o && o.lado === 'p'; })());
  AR.alcVis = (x, y) => ad(u, { x, y }) <= rr;
  const c = await escolherCasa(u, ok, '#8aff9a'); AR.alcVis = null; if (!c) return;
  u.ap -= 2; I[k]--; sfx('heal');
  if (k === 'pluma') { const o = caidoEm3(c.x, c.y); if (unidadeEm(o.x, o.y)) { const L = []; for (let yy = 0; yy < ROWS; yy++) for (let xx = 0; xx < COLS; xx++) if (andavel(xx, yy) && !unidadeEm(xx, yy)) L.push([xx, yy]); L.sort((p, q) => ad({ x: p[0], y: p[1] }, o) - ad({ x: q[0], y: q[1] }, o)); if (L[0]) { o.x = L[0][0]; o.y = L[0][1]; } } o.hp = Math.round(o.mhp * 0.3); o.st = {}; num(o, 'DE PÉ!', '#ffd890'); falaArena(o.nome + ' levanta.'); if (!AR.fila.includes(o)) AR.fila.push(o); }
  else { const o = unidadeEm(c.x, c.y); if (k === 'frasco') { const h = Math.round(o.mhp * 0.45); o.hp = Math.min(o.mhp, o.hp + h); o.st.queimando = 0; num(o, '+' + h, '#8aff9a'); } else { o.mp = Math.min(o.mmp || o.mp + 30, o.mp + 30); num(o, '+30 PM', '#8fd0ff'); } }
  poeira3(cx3(c.x), pyc(c.x, c.y) - 10, 8, '#ffe8a0', { g: -0.04 }); await wait(16);
}
