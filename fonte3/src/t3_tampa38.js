// ================= T3 v38: A TAMPINHA ANDA PELO VALE E PELA CASA =================
// Pedido do usuário: "não vejo ela pelo mapa, pode adicionar? principalmente dentro da casa".
// - NA CASA DO BAÚ (cidade12 'casaBau'): sempre lá, menos no meio do dia (9h–16h, quando sai atrás do dragão). Rotina:
//   o porta-joias no quarto da Lume, a lareira, a cama-tampa (dorme encostada), a estante das lembranças.
// - NO VALE (vilaMapa3): de 9h a 16h, anda atrás do dragão (a "irmã" do Gaia); sem dragão, atrás do baú. De noite, em casa.
// - Falar com ela: falas curtas que mudam com a hora, o dragão, a Lume, o capítulo; ela responde com eco (repete a última
//   palavra de quem falou com ela antes: o jeito de mímico).
const temTampa38 = () => !!(G.flags && G.flags.tampa29);
const foraDeDia38 = () => { const h = typeof H5 === 'function' ? H5() : hora3() / 60; return h >= 9 && h < 16; };
function sprTampa38(n, t) {
  const c = (typeof tampaIA29 === 'function' && tampaIA29(t, n.dorme ? 'dorme' : '', { dir: n.dir, andando: n.anda || n.mov })) || (typeof tampinhaArt29 === 'function' ? tampinhaArt29(Math.floor(t / 14), '') : null);
  if (!c) return null; const m = meia(c); if (m && c._esq !== undefined) m._esq = c._esq; return m;
}
const FALA38 = () => {
  const F = G.flags, nf = (filhote3() || {}).nome || 'o dragão', h = typeof H5 === 'function' ? H5() : 12, L = [];
  if (h >= 21 || h < 6) L.push('* ' + nmTampa29() + ' está meio dormindo, com a tampa entreaberta. Quando você chega perto, ela fecha bem devagar, para não fazer barulho, e abre só um olho.');
  L.push('* ' + nmTampa29() + ' dá três pulinhos no lugar e abre a tampa: lá dentro, uma pedrinha brilhante, um botão e uma pena. — Ela está mostrando o tesouro. Todo dia é o mesmo tesouro. Todo dia ela mostra como se fosse novo.');
  L.push('* Você diz o nome dela. ' + nmTampa29() + ' repete a última sílaba, na SUA voz, só que mais fina. Depois fica muito orgulhosa disso.');
  if (filhote3()) L.push('* ' + nmTampa29() + ' olha para os lados, procurando ' + nf + '. Quando acha, sai pulando, e a tampa bate "tec, tec, tec" no chão inteiro do caminho.');
  if (filhote3()) L.push('* Ela tem uma marquinha de fuligem na tampa. ' + nf + ' espirrou perto. Ela não deixa ninguém limpar.');
  if (typeof lumeEmCasa6 === 'function' && lumeEmCasa6()) L.push('* Ela olha para a escada, para o quarto da Lume, e depois para você, como quem pergunta se pode subir. Ela sempre pode. Ela pergunta sempre mesmo assim.');
  L.push('* ' + nmTampa29() + ' encosta na sua madeira e fica. Não quer nada. Só fica. — Mímico pequeno esquenta igual tijolo no sol.');
  if (G.flags.c9Pt && !G.flags.c9Fim) L.push('* Desde a carta da lanterna, ela dorme virada para a porta. Ninguém ensinou.');
  return L;
};
async function falarTampa38() {
  const L = FALA38(), F = G.flags; F.tf38 = ((F.tf38 || 0) + 1);
  await say(L[(F.tf38 - 1) % L.length]);
  if (F.tf38 % 3 === 0) await say('...' + (G.name || 'baú').slice(-2) + '! ' + (G.name || 'baú').slice(-2) + '!', 'tampa29');
}
// ---------- no vale ----------
{ const _mn38 = vmMontarNPCs; vmMontarNPCs = function () { const r = _mn38.apply(this, arguments);
  try { if (temTampa38() && VM.npcs) { const P = { k: 'tampa38', nome: nmTampa29(), x: VM.px + 10, y: VM.py + 6, dir: [0, 1], cam: [], espera: 60, sumiu: !foraDeDia38(), f: 0, lug: 'segue2' }; VM.npcs.push(P); } } catch (e) { }
  return r; }; }
{ const _an38 = vmAtualizaNPC; vmAtualizaNPC = function (n) {
  if (n.k !== 'tampa38') return _an38.apply(this, arguments);
  n.sumiu = !foraDeDia38(); if (n.sumiu) return;
  const d0 = VM.npcs.find(q => q.k === 'filhote'), alvo = d0 && !d0.sumiu ? d0 : { x: VM.px, y: VM.py };
  const dx = alvo.x - n.x, dy = alvo.y - n.y, d = Math.hypot(dx, dy);
  if (d > 200) { n.x = alvo.x + 12; n.y = alvo.y + 4; }   // ficou longe demais: aparece pulando do lado
  if (d > 18) { const v = Math.min(1.3, 0.35 + d / 70) * ((n.f % 16) < 10 ? 1 : 0.3); n.x += dx / d * v; n.y += dy / d * v; n.anda = true; n.dir = Math.abs(dx) > Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)]; }   // pulinhos
  else { n.anda = false; if (--n.espera <= 0) { n.espera = ri5(50, 160); n.dir = [[1, 0], [-1, 0], [0, 1]][ri5(0, 2)]; } }
  n.f++; }; }
{ const _sn38 = vmSprNPC; vmSprNPC = function (n, t) { if (n.k === 'tampa38') return sprTampa38(n, t); return _sn38.apply(this, arguments); }; }
{ const _vf38 = vmFalar; vmFalar = async function (n) { if (n && n.k === 'tampa38') return falarTampa38(); return _vf38.apply(this, arguments); }; }
// ---------- na casa ----------
{ const _np38 = npcs12; npcs12 = function (d) {
  const L = _np38.apply(this, arguments);
  try { if (temTampa38() && typeof CIDADES12 !== 'undefined' && d === CIDADES12.casaBau && !foraDeDia38()) {
    const n = { id: 'tampaC38', p: 'tampa38', x: 7, y: 4, falas: 'tampaC38',
      rot: [[7, 4, 'olhar', 420, 'down'], [14, 12, 'olhar', 300, 'up'], [22, 15, 'dormir', 500, 'down'], [10, 12, 'olhar', 260, 'up'], [5, 12, 'olhar', 240, 'up']] };
    const one = _np38.call(this, { npcs: [n] })[0]; if (one) L.push(one); } } catch (e) { }
  return L; }; }
{ const _sg38 = sprGente12; sprGente12 = function (n, t) { if (n && n.p === 'tampa38') { n.dorme = n.acao === 'dormir' || (n.rot && n.rot[n.ri] && n.rot[n.ri][2] === 'dormir' && !n.mov); return sprTampa38(n, t); } return _sg38.apply(this, arguments); }; }
FALA_ESP12.tampaC38 = async () => { await falarTampa38(); return true; };
Object.defineProperty(NOME12, 'tampa38', { get: () => 'Falar com ' + nmTampa29(), configurable: true });
// no escuro da casa, a pedrinha do tesouro dela brilha um pouco (dá para achar ela à noite)
function furosExtra12(furo, npcs) { for (const n of npcs || []) if (n.p === 'tampa38' && !n.some) furo(n.px, n.py - 6, 30, 0.85); }
