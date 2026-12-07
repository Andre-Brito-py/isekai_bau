// ================= O OVO (mecânica permanente da T3, a partir do Cap. 3) =================
// Bíblia: "o grupo recebe/encontra um ovo de dragão que só choca no CALOR; o baú o carrega DENTRO ('é quentinho').
// O FILHOTE nasce no meio da T3... Elemento definido pela ESCOLHA/AMBIENTE (fogo, gelo, tempestade, âmbar?)".
// COMO FUNCIONA:
//  - G.ovo3 = { calor 0-100, af {brasa, luz, geada, faisca, ambar}, cuidado (total de calor dado), frio (vezes que
//    esfriou), hoje (dia do último "contar história") }.
//  - O CALOR CAI com o tempo fora de casa: cada expedição/viagem -12; cada luta em que o baú apanha de GEADA -4.
//  - AQUECER (sede, "O ovo"): Forja (+35, brasa +2; custa 2 madeira), Luz da Lume à noite (+25, luz +2), Pedras da
//    fogueira (+20, brasa +1; custa 1 madeira), Contar uma história (+6, âmbar +1; 1 vez por dia). Descansar dentro do
//    baú: +12, âmbar +1 (com fogueira, +8 a mais).
//  - NA LUTA: quando o BAÚ leva golpe de um elemento, o ovo sente: +1 naquela afinidade (máx. 3 por luta). Brasa
//    aquece (+3), geada esfria (-4).
//  - FRIO: abaixo de 25 a voz avisa; se chegar a 0, o ovo "fica quieto": frio +1, geada +2, e volta a 20 (não morre;
//    nunca punir com morte). O filhote vai lembrar disso (afinidade de gelo e um jeito mais calado).
//  - O ELEMENTO do filhote = a maior afinidade quando ele nascer (meio da T3). Empate: âmbar.
const AF3 = { brasa: { nm: 'Brasa', c: '#ff8a40' }, luz: { nm: 'Luz', c: '#ffe080' }, geada: { nm: 'Geada', c: '#8fe3ff' }, faisca: { nm: 'Faísca', c: '#c8a0ff' }, ambar: { nm: 'Âmbar', c: '#ffb848' } };
function ovo3() { if (!G.ovo3) G.ovo3 = { calor: 70, af: { brasa: 1, luz: 0, geada: 0, faisca: 0, ambar: 1 }, cuidado: 0, frio: 0, hoje: -1 }; return G.ovo3; }
const temOvo3 = () => !!(G.flags && G.flags.c2Ovo3 && !G.flags.filhote3);
function afMaior3() { const A = ovo3().af; let k = 'ambar', v = -1; for (const [e, n] of Object.entries(A)) if (n > v || (n === v && e === 'ambar')) { k = e; v = n; } return k; }
async function mudaCalor3(d, quieto) {
  if (!temOvo3()) return; const O = ovo3(), a = O.calor;
  O.calor = clamp(O.calor + d, 0, 100); if (d > 0) O.cuidado += d;
  if (quieto) return;
  if (O.calor === 0) { O.frio++; O.af.geada += 2; O.calor = 20; await say('[O ovo... ficou QUIETO. A casca está fria. Ele não morreu: eu ainda escuto. Mas ele vai lembrar disso.]', 'sis'); }
  else if (a >= 25 && O.calor < 25) await say('[O ovo está esfriando (' + O.calor + '). Precisa de calor logo: forja, fogueira, a luz da Lume à noite.]', 'sis');
}
function ovoArtG3(t, k = 1) {   // o ovo em qualquer tamanho; brilho pela afinidade maior e pelo calor
  const f = Math.floor(t / 12) % 4, O = ovo3(), cor = AF3[afMaior3()].c, kk = 'og' + f + afMaior3() + (O.calor < 25 ? 'f' : '') + k; if (A3[kk]) return A3[kk];
  const P = new Pix(14 * k, 16 * k), C = ramp(O.calor < 25 ? '#8a6a6a' : '#c8602a');
  P.ball(7 * k, 9 * k, 6 * k, 7 * k, C, { amb: 0.45 });
  const g = O.calor < 25 ? '#a8a0b0' : [cor, '#fff0c0', cor, cor][f];
  P.line(4 * k, 5 * k, 6 * k, 11 * k, g); P.line(9 * k, 4 * k, 8 * k, 12 * k, g); if (k > 1) { P.line(5 * k, 12 * k, 9 * k, 13 * k, g); P.line(3 * k, 8 * k, 4 * k, 10 * k, g); }
  P.p(5 * k, 6 * k, '#fff0c0');
  return A3[kk] = P.outline().canvas();
}
ovoArt3 = function (t) { return ovoArtG3(t, 1); };
// HUD do ovo na sede (debaixo dos materiais)
SEDE_HUD3.push(t => {
  if (!temOvo3()) return; const O = ovo3(), x = 6, y = 20, w = 66;
  bx.fillStyle = 'rgba(10,8,20,0.72)'; bx.fillRect(4, y - 1, w + 26, 12);
  bx.drawImage(ovoArtG3(t, 1), x, y - 3, 9, 10);
  bx.fillStyle = '#2a2030'; bx.fillRect(x + 12, y + 3, w, 4); bx.fillStyle = O.calor < 25 ? '#8fb0ff' : O.calor < 50 ? '#ffb848' : '#ff8a40'; bx.fillRect(x + 12, y + 3, Math.round(w * O.calor / 100), 4);
  if (O.calor < 25 && Math.floor(t / 20) % 2) txt('!', x + w + 16, y - 1, { col: '#8fb0ff' });
});
// tela "O ovo"
SEDE_EXTRA3.push({ k: 'ovo', label: 'O ovo', d: 'Ver e aquecer o ovo de dragão. Ele precisa de calor; o jeito de aquecer muda o que ele vai ser.', cond: temOvo3, run: telaOvo3 });
async function telaOvo3() {
  for (;;) {
    const O = ovo3(), noite = ['noite', 'madrugada'].includes(fase3()), dia = Math.floor(hora3() / 1440);
    const afTxt = Object.entries(O.af).filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1]).map(([e, n]) => AF3[e].nm + ' ' + n).join(', ') || 'nenhuma ainda';
    const ops = [
      { k: 'forja', label: 'Na forja', right: '+35', disabled: !temPred3('forja') || (vila3().mat.madeira || 0) < 2, d: temPred3('forja') ? 'Brasa da forja da Rita. +35 calor, Brasa +2. Custa 2 madeira.' : 'Precisa da Forja da Rita.' },
      { k: 'lume', label: 'Na luz da Lume', right: '+25', disabled: !noite, d: noite ? 'A Lume vira lustre e abraça o ovo com luz. +25 calor, Luz +2.' : 'Só à noite (agora é ' + fase3() + ').' },
      { k: 'pedras', label: 'Pedras da fogueira', right: '+20', disabled: !temPred3('fogueira') || (vila3().mat.madeira || 0) < 1, d: temPred3('fogueira') ? 'Pedras quentes da fogueira comunal em volta da casca. +20 calor, Brasa +1. Custa 1 madeira.' : 'Precisa da Fogueira comunal.' },
      { k: 'hist', label: 'Contar uma história', right: '+6', disabled: O.hoje === dia, d: O.hoje === dia ? 'Já contou hoje. Ele está pensando na última.' : 'Contar pra ele uma história da masmorra. +6 calor, Âmbar +1. Uma vez por dia.' }];
    const i = await list({ x: -OXW() + Math.max(6, (W - 210) / 2), y: 52, w: 210, title: 'O ovo · calor ' + O.calor + '/100', items: ops, desc: n => (ops[n] ? ops[n].d + '\n' : '') + 'Afinidades: ' + afTxt + '.', descY: 186, allowDisabled: true });
    if (i < 0) return;
    const k = ops[i].k; if (ops[i].disabled) { sfx('cancel'); continue; }
    sfx('item');
    if (k === 'forja') { vila3().mat.madeira -= 2; O.af.brasa += 2; await mudaCalor3(35, true); await say(['* A Rita coloca o ovo num ninho de ferro em cima da brasa. Ela não diz nada. Ela fica olhando até a casca brilhar.', '* O ovo esquenta na forja. A cada batida do martelo, ele bate de volta, por dentro.'][O.cuidado % 2]); }
    if (k === 'lume') { O.af.luz += 2; await mudaCalor3(25, true); await say(['* A Lume vira lustre e se enrola em volta do ovo. A luz dela fica mais baixa, mais quente. Ela cantarola sem perceber.', 'Ele tá ouvindo. Juro. Quando eu paro de cantar, ele mexe.'][O.cuidado % 2], O.cuidado % 2 ? 'lume' : undefined); }
    if (k === 'pedras') { vila3().mat.madeira -= 1; O.af.brasa += 1; await mudaCalor3(20, true); await say('* Pedras quentes da fogueira, enroladas em pano, em volta da casca. O Afonso jura que é o mesmo jeito de fermentar pão.'); }
    if (k === 'hist') { O.hoje = dia; O.af.ambar += 1; await mudaCalor3(6, true); await say(['* Você conta a história do slime que queria ser escada. O ovo escuta. Você tem certeza de que ele escuta.', '* Você conta do dia em que acordou num corredor, sendo um baú, com sede de nada. A casca fica morna embaixo da sua tampa.', '* Você conta da Lume. A voz de âmbar pede para você pular a parte do beijo. Você não pula.'][Math.floor(O.cuidado / 7) % 3]); }
  }
}
// tempo fora de casa esfria; descansar aquece
{ const _ex = expedicao3; expedicao3 = async function (k) { const r = await _ex.apply(this, arguments); if (temOvo3()) await mudaCalor3(-12); return r; }; }
{ const _ds = descansar3; descansar3 = async function () { const r = await _ds.apply(this, arguments); if (temOvo3()) { const O = ovo3(); O.af.ambar += 1; if (temPred3('fogueira')) O.af.brasa += 0; await mudaCalor3(12 + (temPred3('fogueira') ? 8 : 0), true); } return r; }; }
// na luta: o ovo sente o que o baú sente
{ const _dn = dano; dano = function (u, v, cor, o = {}) {
  const r = _dn.apply(this, arguments);
  try {
    if (temOvo3() && AR && u && u.id === 'bau' && u.lado === 'p' && v > 0 && AF3[TIPO3]) {
      AR._ovoAf = AR._ovoAf || 0;
      if (AR._ovoAf < 3) { AR._ovoAf++; ovo3().af[TIPO3]++; }
      if (TIPO3 === 'brasa') mudaCalor3(3, true); if (TIPO3 === 'geada') mudaCalor3(-4, true);
    }
  } catch (e) { }
  return r;
}; }

// ================= TIAGO JOGÁVEL (bíblia: elenco masculino; "Herói nº 30: protege a casa vizinha e quebra escudo") =================
const temTiago3 = () => !!(G.grupo3 || []).find(m => m.id === 'tiago');
function entraTiago3() {
  if (temTiago3()) return;
  const G3 = G.grupo3, lv = Math.round(G3.reduce((s, m) => s + (m.lv || 30), 0) / G3.length), R = G3.find(m => m.id === 'rita') || G3[0];
  const m = membroT3({ id: 'tiago', lv, mhp: Math.round((R.mhp || 760) * 1.04), mmp: 50, atk: Math.round((R.atkF || 66) * 0.92), mag: 24, def: Math.round((R.defF || 50) * 1.12), mdef: Math.round((R.defM || 32) * 1.05), spd: 11 });
  G3.push(m);
}
// equipamento: o que a Rita usa (menos arma) o Tiago também usa; e a espada dele
for (const e of Object.values(EQ3)) if (e.who && e.who.includes('rita') && e.slot !== 'arma' && !e.who.includes('tiago')) e.who.push('tiago');
Object.assign(EQ3, {
  espadaTrinta: { nm: 'Espada do Número Trinta', slot: 'arma', who: ['tiago'], mod: { atk: 9 }, fx: [], d: 'Espada de herói da Coroa, com o número raspado da lâmina. +9 ATQ.' },
  escudoBalde: { nm: 'Tampa de Panela Reforçada', slot: 'roupa', who: ['tiago'], mod: { def: 7, mdef: 4, mhp: 30 }, fx: [], d: 'Ele perdeu o escudo da Coroa. O Afonso deu a tampa da panela grande. +7 DEF, +4 RESIST, +30 PV.' }
});
// técnicas dele (Tensão, como os golpes físicos)
function quebraForcada3(o, n) {
  if (!o || o.lado !== 'e' || o.hp <= 0 || !o.escMax || o.st.quebra) return;
  o.esc = Math.max(0, o.esc - n); num(o, '-' + n + ' ESCUDO', '#e8f0ff'); tensao3(4);
  if (o.esc <= 0) { o.st.quebra = 1; o.prep = null; AR.avisos = (AR.avisos || []).filter(a => a.e !== o); num(o, 'QUEBRA!', '#ffffff'); sfx('crit'); shake(9); AR.hitstop = 10; falaArena(o.nome + ' QUEBROU: perde a vez e leva o dobro!'); tensao3(10); }
}
Object.assign(TEC3, {
  interpor: { quem: 'tiago', lv: 1, nm: 'Interpor', ac: 2, t: 15, pm: 0, alvo: 'si', d: 'Até a próxima vez dele: golpe em aliado COLADO nele vem nele (dano x0,7). Duas vezes.',
    run: async (u) => { u.st.interpor = 2; num(u, 'NA FRENTE!', '#d8e8ff'); sfx('guard'); } },
  quebraEscudo: { quem: 'tiago', lv: 1, nm: 'Golpe do Trinta', ac: 4, t: 25, pm: 0, alc: [1, 1], alvo: 'ini', d: 'A espada acha a rachadura: x1,1 e tira 2 de ESCUDO, fraco ou não.',
    run: async (u, o) => { await golpe(u, o, 1.1); if (o.hp > 0) quebraForcada3(o, 2); } },
  bandeira: { quem: 'tiago', lv: 1, nm: 'Bandeira Rasgada', ac: 3, t: 35, pm: 0, rec: 3, alvo: 'si', d: 'O estandarte velho da Coroa, de cabeça para baixo: aliados a até 2 curam 12% e ganham VELA (próximo golpe pela metade).',
    run: async (u) => { sfx('buff'); shake(3); for (const o of AR.u) if (o.lado === 'p' && o.hp > 0 && ad(o, u) <= 2) { const h = Math.round(o.mhp * 0.12); o.hp = Math.min(o.mhp, o.hp + h); o.st.vela = 1; num(o, '+' + h, '#8aff9a'); } } },
  investidaHeroi: { quem: 'tiago', lv: 1, nm: 'Investida do Herói', ac: 5, t: 45, pm: 0, rec: 3, alc: [2, 3], alvo: 'ini', d: 'Corre em linha reta até o alvo (para do lado dele) e bate x1,5; empurra e pode derrubar.',
    run: async (u, o) => {
      const dx = Math.sign(o.x - u.x), dy = Math.sign(o.y - u.y); let x = u.x, y = u.y;
      while (true) { const nx = x + dx, ny = y + dy; if (nx === o.x && ny === o.y) break; if (!andavel(nx, ny) || unidadeEm(nx, ny)) break; x = nx; y = ny; }
      if (x !== u.x || y !== u.y) { const x0 = cxu(u), y0 = cyu(u); u.x = x; u.y = y; const x1 = cxu(u), y1 = cyu(u); for (let f = 0; f < 8; f++) { const k = 1 - (f + 1) / 8; u.anim.dx = (x0 - x1) * k; u.anim.dy = (y0 - y1) * k; if (f % 2 === 0) poeira3(cxu(u) - dx * 6, cyu(u), 2, '#c8a878'); await wait(1); } u.anim.dx = u.anim.dy = 0; }
      if (ad(u, o) === 1) { await golpe(u, o, 1.5); if (o.hp > 0) { await empurrar(u, o); aplicarEst3(o, 'caido', 1, 50); } }
    } }
});
Object.assign(TEC3.quebraEscudo, { brk: 0 });
ARMA3.tiago = ARMA3.tiago || { nm: 'Varredura', min: 1, max: 1, forma: 'largo', pow: 0.85 };
Object.assign(EST3, { interpor: { nm: 'Na frente', c: '#d8e8ff', d: 'Golpes em aliados colados vêm nele.' } });
// o golpe que ia num aliado colado vai no Tiago
{ const _gI = golpe; golpe = async function (a, d, pow, mag = false, longe = false) {
  if (AR && a && d && a.lado === 'e' && d.lado === 'p' && d.id !== 'tiago') {
    const T = AR.u.find(q => q.id === 'tiago' && q.lado === 'p' && q.hp > 0 && (q.st.interpor || 0) > 0 && ad(q, d) === 1);
    if (T) { T.st.interpor--; num(T, 'INTERPÔS!', '#d8e8ff'); sfx('guard'); falaArena('O Tiago entra na frente de ' + d.nome + '.'); return _gI.call(this, a, T, pow * 0.7, mag, longe); }
  }
  return _gI.call(this, a, d, pow, mag, longe);
}; }
{ const _pvI = proximaVez; proximaVez = async function () { if (AR && AR.fila && AR.fila[0] && AR.fila[0].id === 'tiago') AR.fila[0].st.interpor = 0; return _pvI.apply(this, arguments); }; }
PASSOS3.tiago = 3;

// ================= FORMAÇÃO: baú fixo + 2 (bíblia) =================
const FORMA_OK3 = () => (G.grupo3 || []).filter(m => m.id !== 'filhote').length > 3;
SEDE_EXTRA3.push({ k: 'formacao', label: 'Formação', d: 'Quem sai com o baú: ele vai sempre, mais dois.', cond: FORMA_OK3, run: telaFormacao3 });
async function telaFormacao3() {
  const outros = G.grupo3.filter(m => m.id !== 'bau' && m.id !== 'filhote'), esc = outros.slice(0, 2).map(m => m.id);
  for (;;) {
    const ops = outros.map(m => ({ label: (esc.includes(m.id) ? '[x] ' : '[ ] ') + m.nome, right: 'Nv ' + m.lv, d: m.papel || '' }));
    ops.push({ label: 'Pronto', d: esc.length === 2 ? 'Sair com: baú, ' + esc.map(k => G.grupo3.find(m => m.id === k).nome).join(' e ') + '.' : 'Escolha dois.' , disabled: esc.length !== 2 });
    const i = await list({ x: -OXW() + Math.max(6, (W - 170) / 2), y: 70, w: 170, title: 'Formação (baú + 2)', items: ops, desc: n => ops[n] && ops[n].d, descY: 196, allowDisabled: true });
    if (i < 0 || i === outros.length) { if (esc.length !== 2) { sfx('cancel'); continue; } break; }
    const id = outros[i].id; if (esc.includes(id)) esc.splice(esc.indexOf(id), 1); else { if (esc.length >= 2) esc.shift(); esc.push(id); }
    sfx('item');
  }
  const bau = G.grupo3.find(m => m.id === 'bau'), sel = esc.map(k => G.grupo3.find(m => m.id === k)), resto = G.grupo3.filter(m => m !== bau && !sel.includes(m));
  G.grupo3 = [bau, ...sel, ...resto];   // o filhote, se existir, vai junto sempre (partyPadrao3)
}
