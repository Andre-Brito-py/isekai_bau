// ================= A OFICINA DO 31 (pedido do usuário: "o ônibus deve ser um divisor de águas para o avanço tecnológico do
// país do baú, um legado do nosso motorista; os estudiosos, estudando o ônibus, criam coisas para o reino do baú, sem perder
// o tom de fantasia, como em Tempest").
// Passo de história "O Conselho do Motor" (depois da Rua do 31 e da Casa do Baú): Zacarias, Osvaldo, o mordomo da
// Ampulheta, a Profª Neide e o Tiago pedem para ESTUDAR o ônibus. O Tiago dá os nomes de lá (farol, pneu, motor, rádio,
// buzina, bateria, letreiro) e o vale traduz para os nomes daqui. Uma regra só: o BANCO DO MOTORISTA e o BONÉ ficam onde
// estão (SEGREDO: nunca explicar por quê). "Ele sempre deixava tudo funcionando." Três dias depois: a OFICINA DO 31.
// ESTUDOS: um de cada vez na bancada, custam material e DIAS (contam ao descansar). Cada invenção é uma peça do ônibus
// lida por olhos de vela: muda o MAPA (moinho de engrenagens no rio, lampiões de pedra-luz, carroça de roda de seiva,
// estrada de pedra-batida, trompa na torre, faíscas azuis na forja) e o JOGO (efeitos abaixo).

const OFI6 = () => (G.flags.ofic6 = G.flags.ofic6 || { feitos: {}, atual: null });
const temInv6 = k => !!(G.flags.ofic6 && G.flags.ofic6.feitos[k]);
const INV6 = {
  lente: { nm: 'Pedra-Luz', peca: 'o farol', quem: 'Seu Osvaldo', custo: { pedra: 6, ferro: 3 }, dias: 2,
    d: 'O Osvaldo passou uma semana olhando o FAROL. "Luz que não precisa de ninguém." Ele lixou âmbar até virar lente e prendeu um pedaço de Vão dentro: luz branca que não tremula.',
    ef: 'Lampiões de pedra-luz no vale. Lutas DE NOITE: os inimigos já começam LIDOS (a luz entrega).' },
  roda: { nm: 'Roda de Seiva', peca: 'o pneu', quem: 'Musgo e Mestre Zacarias', custo: { madeira: 8, couro: 3 }, dias: 2,
    d: 'O Zacarias apertou o pneu uma tarde inteira. O Musgo, sem dizer nada, trouxe a seiva de uma árvore da estufa que fica dura e macia ao mesmo tempo. Roda que não quebra na pedra.',
    ef: 'Carroças de roda macia: toda expedição traz +1 de cada material.' },
  engrenagem: { nm: 'Moinho de Engrenagens', peca: 'o motor', quem: 'o mordomo e Mestre Zacarias', custo: { madeira: 10, pedra: 6, ferro: 4 }, dias: 3, req: ['roda'],
    d: 'O mordomo abriu a tampa do motor e não falou por duas horas. "Dentes que conversam com dentes. Como um relógio que resolveu TRABALHAR." O rio agora gira uma roda, e a roda gira o vale.',
    ef: 'Moinho no rio: +2 madeira e +2 pedra todo dia, sozinho.' },
  buzina: { nm: 'Trompa do Vale', peca: 'a buzina', quem: 'Seu Osvaldo e a Rita', custo: { ferro: 6, couro: 2 }, dias: 2,
    d: 'A buzina não se copia. Mas o Osvaldo achou o JEITO do som: um cano de bronze que dobra três vezes, como quem engole o grito antes de soltar. Ouve-se do portão até a estufa.',
    ef: 'A trompa na torre: toda luta começa com +10 de Tensão (o vale inteiro grita junto).' },
  radio: { nm: 'Concha-que-Canta', peca: 'o rádio', quem: 'Profª Neide e Ofélia', custo: { pedra: 4, couro: 4, ferro: 2 }, dias: 2,
    d: 'O rádio "pega" vozes do ar. A Neide disse a palavra "frequência" e a Ofélia carimbou. Duas conchas de pedra afinadas no mesmo chiado: o que se diz numa, a outra repete. Uma ficou em Auren.',
    ef: 'Toda manhã chega uma ENCOMENDA de Auren pela concha (frasco, tinta ou cobres).' },
  bateria: { nm: 'Forja de Faísca', peca: 'a bateria', quem: 'o Tiago e a Rita', custo: { ferro: 10, pedra: 4 }, dias: 3, req: ['lente'],
    d: 'O Tiago explicou "bateria" três vezes e desistiu: "é um raio dormindo numa caixa". A Rita entendeu na primeira. O fole da forja agora sopra faísca azul e o ferro aprende a cortar mais fundo.',
    ef: 'Faíscas azuis na forja. Ganha a LÂMINA DE FAÍSCA e a COTA ENGRENADA.' },
  letreiro: { nm: 'Prensa de Letras', peca: 'o letreiro', quem: 'Profª Neide e Juvenal', custo: { madeira: 6, ferro: 4 }, dias: 2, req: ['radio'],
    d: 'O letreiro do ônibus acende letra por letra. A Neide quis isso em papel. O Juvenal entalhou um alfabeto inteiro em madeira, letra solta por letra solta, e agora a cartilha sai igual cem vezes. Os setes ele entorta à mão depois.',
    ef: 'Cartilhas para o vale: o grupo ganha +10% de XP em toda vitória.' },
  estrada: { nm: 'Estrada de Pedra-Batida', peca: 'o caminho que o ônibus lembra', quem: 'Mestre Zacarias e o vale inteiro', custo: { pedra: 14, madeira: 6 }, dias: 3, req: ['roda', 'engrenagem'],
    d: 'O Tiago desenhou no chão a estrada de onde o ônibus veio: lisa, sem buraco, com faixa. O vale riu. Depois o vale inteiro pegou pá. Pedra batida com o moinho, até o portão e além.',
    ef: 'Estrada até Auren: expedições levam 2 h em vez de 3, e mercadores deixam +15 cobres por dia.' }
};
const ORD6 = ['lente', 'roda', 'engrenagem', 'buzina', 'radio', 'bateria', 'letreiro', 'estrada'];
const podeInv6 = k => { const I = INV6[k], V3 = vila3(); return (I.req || []).every(temInv6) && Object.entries(I.custo).every(([m, n]) => (V3.mat[m] || 0) >= n); };
Object.assign(EQ3, {
  laminaFaisca6: { nm: 'Lâmina de Faísca', slot: 'arma', who: ['rita', 'tiago'], mod: { atk: 14, mag: 4 }, fx: [], d: 'Da Forja de Faísca. O fio estala azul quando corta. +14 ATQ, +4 MAG.' },
  cotaEngrenada6: { nm: 'Cota Engrenada', slot: 'roupa', who: ['bau', 'lume', 'rita', 'tiago'], mod: { def: 10, mdef: 6, mhp: 40 }, fx: [], d: 'Anéis de ferro presos por engrenagenzinhas do mordomo. +10 DEF, +6 RESIST, +40 PV.' }
});

// ---------- o mapa: a oficina, o moinho, a carroça, a estrada ----------
Object.assign(VMLUG, { oficina: [[51, 9], [50, 9], [52, 9]] });
{ const _vx6 = vmExtraObjs; vmExtraObjs = function (obj, set, T) {
  _vx6.apply(this, arguments);
  if (!G.flags.oficina6 || !onibusFora3()) return;
  for (let y = 5; y <= 9; y++) for (let x = 49; x <= 53; x++) set(x, y, 'terra');
  obj('oficina6', 50, 5, 4, 3, { nome: 'Oficina do 31', porta: [51, 8] });
  if (temInv6('engrenagem')) obj('moinho6', 35, 24, 2, 2, { nome: 'Moinho de Engrenagens' });
  if (temInv6('roda')) obj('carroca6', 18, 21, 2, 1, { nome: 'Carroça de Roda de Seiva' });
  if (temInv6('estrada')) { for (let y = 18; y < VMH; y++) for (const x of [21, 22, 23]) if (T[y][x] === 'terra') set(x, y, 'praca'); for (let x = vmRio(15) + 2; x <= 47; x++) if (T[15][x] === 'terra') set(x, 15, 'praca'); }
}; }
{ const _vs6 = vmAssinatura; vmAssinatura = function () { return _vs6.apply(this, arguments) + '|of' + (G.flags.oficina6 ? 1 : 0) + Object.keys((G.flags.ofic6 || { feitos: {} }).feitos).join(''); }; }
function oficinaArt6(o, noite) {
  const w = o.w * 16, h = o.h * 16 + 34, base = h - 4, c = mk(w, h), x = c.getContext('2d');
  for (let i = 0; i < w; i += 7) px5(x, (i / 7) % 2 ? '#6a6458' : '#7a7468', i, base, 6, 4);
  const t0 = base - 30;
  for (let i = 2; i < w - 2; i += 5) { px5(x, (i / 5) % 2 ? '#7a5034' : '#6a4428', i, t0, 5, 30); px5(x, '#4a2a18', i, t0, 1, 30); }   // tábuas
  px5(x, '#5a5048', 2, base - 6, w - 4, 6); for (let i = 2; i < w - 2; i += 8) px5(x, '#4a4038', i, base - 6, 1, 6);   // rodapé de pedra
  telhado5(x, -2, t0 - 26, w + 4, 26, '#5a5a6a', false);
  // portão grande ABERTO: dentro, a bancada e um farol desmontado brilhando
  const px = w / 2 - 13, pw = 26, py = base - 24; px5(x, '#2a1a10', px - 2, py - 2, pw + 4, 26); px5(x, '#1a1210', px, py, pw, 24);
  px5(x, '#5a3a20', px + 3, py + 14, pw - 6, 3); px5(x, '#3a2a18', px + 5, py + 17, 2, 7); px5(x, '#3a2a18', px + pw - 7, py + 17, 2, 7);
  x.fillStyle = noite ? '#fff8e8' : '#d8e8f0'; x.beginPath(); x.arc(px + 9, py + 10, 3, 0, 7); x.fill(); px5(x, '#8a8a90', px + 14, py + 9, 6, 4); px5(x, '#c89a30', px + 16, py + 7, 2, 2);
  for (const [dx, f] of [[px - 9, 1], [px + pw + 2, -1]]) { px5(x, '#6a4428', dx, py - 1, 7, 25); for (let yy = py; yy < py + 24; yy += 4) px5(x, '#4a2a18', dx, yy, 7, 1); px5(x, '#2a2a30', dx + (f > 0 ? 5 : 1), py + 4, 1, 2); }
  // o PNEU pendurado na fachada (a placa da oficina): anel preto, aro, um 31 pintado pelo Juvenal (o 1 reto, o 3 torto)
  const cx = w / 2, cy = t0 - 8; x.fillStyle = '#1a1a1e'; x.beginPath(); x.arc(cx, cy, 9, 0, 7); x.fill(); x.fillStyle = '#2e2e34'; x.beginPath(); x.arc(cx, cy, 7, 0, 7); x.fill();
  x.fillStyle = '#9a9aa4'; x.beginPath(); x.arc(cx, cy, 4, 0, 7); x.fill(); px5(x, '#5a5a64', cx - 1, cy - 1, 2, 2);
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.28; px5(x, '#3a3a42', Math.round(cx + Math.cos(a) * 8), Math.round(cy + Math.sin(a) * 8), 1, 1); }
  px5(x, '#2a2a30', cx, t0 - 26, 1, 10);   // corrente
  // engrenagem no oitão e ferramentas na parede
  x.fillStyle = '#8a7a5a'; x.beginPath(); x.arc(10, t0 + 9, 5, 0, 7); x.fill(); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; px5(x, '#8a7a5a', Math.round(10 + Math.cos(a) * 6) - 1, Math.round(t0 + 9 + Math.sin(a) * 6) - 1, 2, 2); } px5(x, '#4a3a2a', 9, t0 + 8, 2, 2);
  px5(x, '#9a9aa4', w - 12, t0 + 5, 1, 9); px5(x, '#9a9aa4', w - 14, t0 + 5, 5, 2); px5(x, '#7a5030', w - 8, t0 + 6, 1, 8); px5(x, '#9a9aa4', w - 9, t0 + 4, 3, 3);
  janela5(x, 6, t0 + 18, noite, null, false, 7, 6); janela5(x, w - 13, t0 + 18, noite, null, false, 7, 6);
  if (temInv6('radio')) { x.fillStyle = '#e8d8c8'; x.beginPath(); x.moveTo(w - 16, t0 - 14); x.quadraticCurveTo(w - 6, t0 - 24, w - 4, t0 - 12); x.lineTo(w - 12, t0 - 10); x.fill(); px5(x, '#c8a898', w - 12, t0 - 15, 1, 4); px5(x, '#5a4a3a', w - 10, t0 - 10, 1, 10); }   // a concha no telhado
  return c;
}
function moinhoArt6(o, noite) {
  const w = o.w * 16, h = o.h * 16 + 20, base = h - 2, c = mk(w, h), x = c.getContext('2d');
  for (let r = 0; r < 6; r++) for (let i = 0; i < w; i += 8) px5(x, sombra5('#8a8274', 0.85 + ((i + r) % 3) * 0.06), i + (r % 2) * 4, base - 24 + r * 4, Math.min(7, w - i - (r % 2) * 4), 3);
  telhado5(x, -2, base - 44, w + 4, 20, '#7a4a2a', true);
  px5(x, '#3a2618', w / 2 - 3, base - 12, 7, 12); janela5(x, w - 9, base - 20, noite, null, false, 5, 5);
  return c;
}
function carrocaArt6() {
  const c = mk(34, 26), x = c.getContext('2d');
  px5(x, '#7a5030', 3, 8, 26, 8); px5(x, '#5a3a20', 3, 15, 26, 2); for (let i = 5; i < 29; i += 6) px5(x, '#5a3a20', i, 8, 1, 8);
  px5(x, '#a8783a', 6, 2, 8, 6); px5(x, '#c8a050', 16, 4, 7, 4); px5(x, '#6aaa4a', 24, 3, 4, 5);
  px5(x, '#5a3a20', 28, 12, 6, 2);
  for (const wx of [8, 24]) { x.fillStyle = '#1a1a1e'; x.beginPath(); x.arc(wx, 19, 6, 0, 7); x.fill(); x.fillStyle = '#4a3a2a'; x.beginPath(); x.arc(wx, 19, 3, 0, 7); x.fill(); px5(x, '#2e2e34', wx - 6, 18, 1, 2); }
  return c;
}
{ const _va6 = vmArt; vmArt = function (o, noite) {
  if (o.k === 'oficina6') { const k = 'of6' + (noite ? 'n' : '') + (temInv6('radio') ? 'r' : ''); return A3[k] || (A3[k] = oficinaArt6(o, noite)); }
  if (o.k === 'moinho6') { const k = 'mo6' + (noite ? 'n' : ''); return A3[k] || (A3[k] = moinhoArt6(o, noite)); }
  if (o.k === 'carroca6') return A3.car6 || (A3.car6 = carrocaArt6());
  return _va6.apply(this, arguments);
}; }
// animado: a roda d'água do moinho, faíscas azuis na forja, a trompa na torre, lampiões de pedra-luz
{ const _vd6 = vmDesenha; vmDesenha = function (t) {
  const r = _vd6.apply(this, arguments);
  if (!VMG.objs || UI.top()) return r;
  const [cx, cy] = VM.cam, noite = ['noite', 'madrugada', 'entardecer'].includes(fase3());
  for (const o of VMG.objs) {
    if (o.k === 'moinho6') { const wx = o.x * 16 - 4 - cx, wy = (o.y + o.h) * 16 - 14 - cy, a0 = t / 30;
      bx.strokeStyle = '#5a3a20'; bx.lineWidth = 2; bx.beginPath(); bx.arc(wx, wy, 11, 0, 7); bx.stroke(); bx.lineWidth = 1;
      for (let i = 0; i < 8; i++) { const a = a0 + i * 0.785, ex = wx + Math.cos(a) * 13, ey = wy + Math.sin(a) * 13; bx.strokeStyle = '#7a5030'; bx.beginPath(); bx.moveTo(wx, wy); bx.lineTo(ex, ey); bx.stroke(); bx.fillStyle = '#8a6040'; bx.fillRect(Math.round(ex) - 2, Math.round(ey) - 2, 4, 4); }
      bx.fillStyle = '#c8a050'; bx.fillRect(wx - 2, wy - 2, 4, 4);
      if (t % 6 === 0) VM.part.push({ x: o.x * 16 - 4 + Math.cos(a0) * 13, y: (o.y + o.h) * 16 - 2, vx: (Math.random() - 0.5) * 0.4, vy: -0.6, life: 20, c: 'rgba(200,230,255,0.7)', s: 1 }); }
    if (o.k === 'forja' && temInv6('bateria') && t % 9 === 0) VM.part.push({ x: o.x * 16 + 14 + Math.random() * 12, y: (o.y + o.h) * 16 - 26, vx: (Math.random() - 0.5) * 0.8, vy: -0.8 - Math.random() * 0.6, life: 26, c: Math.random() < 0.5 ? '#8ad8ff' : '#e8f8ff', s: 1 });
    if (o.k === 'torre' && temInv6('buzina')) { const c = vmArt(o, false), tx = o.x * 16 + o.w * 8 - cx + 4, ty = (o.y + o.h) * 16 - c.height - cy + 6; bx.fillStyle = '#c89a30'; bx.fillRect(tx, ty, 6, 2); bx.fillRect(tx + 5, ty - 2, 2, 6); bx.fillStyle = '#e8c050'; bx.fillRect(tx + 6, ty - 3, 2, 8); bx.fillStyle = '#8a6a20'; bx.fillRect(tx, ty + 2, 6, 1); }
    if (o.k === 'lampiao' && temInv6('lente') && noite) { const lx = o.x * 16 + 8 - cx, ly = o.y * 16 + 2 - cy; bx.fillStyle = '#f4fbff'; bx.fillRect(lx - 2, ly - 1, 4, 3); luz3(lx, ly, 22, '#c8e8ff', 0.35); }
    if (o.k === 'oficina6' && noite) { luz3(o.x * 16 + 23 - cx, (o.y + o.h) * 16 - 18 - cy, 26, '#ffe8c0', 0.3); }
  }
  return r;
}; }
{ const _lx6 = vmLuzesExtra; vmLuzesExtra = function (furo) { _lx6.apply(this, arguments); if (!VMG.objs) return; for (const o of VMG.objs) { if (o.k === 'oficina6') furo(o.x * 16 + 32, (o.y + o.h) * 16 - 10, 44, 0.85); if (o.k === 'lampiao' && temInv6('lente')) furo(o.x * 16 + 8, o.y * 16 + 2, 58, 0.95); } }; }
// quem estuda vai para a oficina de dia enquanto há estudo na bancada
for (const k of ['zacarias', 'osvaldo']) { const D = (typeof M3 !== 'undefined' && M3[k]) || MORADORES3.find(q => q.k === k); if (!D) continue; const r0 = D.rot; D.rot = h => (G.flags.oficina6 && G.flags.ofic6 && G.flags.ofic6.atual && h >= 9 && h < 16) ? ['oficina', 'martelar'] : r0(h); }

// ---------- a oficina por dentro ----------
async function usarOficina6() {
  const O = OFI6();
  for (;;) {
    const A = O.atual, faltam = A ? Math.max(0, A.fim - dia5()) : 0;
    const ops = [{ k: 'est', label: 'Estudos do 31', d: A ? 'Na bancada: ' + INV6[A.k].nm + ' (' + (faltam ? 'faltam ' + faltam + ' dia' + (faltam > 1 ? 's' : '') : 'fica pronto amanhã cedo') + ').' : 'A bancada está livre. Escolher a próxima peça do ônibus para estudar.' },
      { k: 'reinos', label: 'Os reinos lá fora', d: 'O que cada reino diz da terra do baú.' }, { k: 'inv', label: 'O que já saiu daqui', d: Object.keys(O.feitos).length + ' de ' + ORD6.length + ' invenções. Fama do Domínio: ' + estrelas6() + '.' }, { k: 'sair', label: 'Sair', d: '' }];
    const i = await list({ x: -OXW() + Math.max(6, (W - 190) / 2), y: 60, w: 190, title: 'Oficina do 31', items: ops, desc: n => ops[n] && ops[n].d, descY: 190 });
    const k = i < 0 ? 'sair' : ops[i].k; if (k === 'sair') return;
    if (k === 'reinos') { await telaReinos6(); continue; }
    if (k === 'inv') { const L = ORD6.filter(temInv6).map(q => ({ label: INV6[q].nm, d: '(' + INV6[q].peca + ') ' + INV6[q].ef })); if (!L.length) { await say('* Por enquanto, só serragem e esperança.'); continue; } await list({ x: -OXW() + Math.max(6, (W - 220) / 2), y: 40, w: 220, title: 'Invenções do vale', items: L, desc: n => L[n] && L[n].d, descY: 170 }); continue; }
    if (A) { await say('* ' + INV6[A.k].quem + (INV6[A.k].quem.includes(' e ') ? ' estão' : ' está') + ' debruçado' + (INV6[A.k].quem.includes(' e ') ? 's' : '') + ' na bancada. Ninguém tira o olho do que está fazendo. Só uma mão levanta: "AMANHÃ, chefe".'); continue; }
    const ks = ORD6.filter(q => !temInv6(q)); if (!ks.length) { await say('* A bancada está vazia e limpa. Em cima dela, alguém deixou um pano dobrado e escreveu a giz: "o resto é com o vale".'); continue; }
    const os = ks.map(q => { const I = INV6[q], falta = (I.req || []).filter(r => !temInv6(r)); return { k: q, label: I.nm, right: diasInv6(q) + 'd', disabled: !podeInv6(q), d: '(' + I.peca + ' · ' + I.quem + ') ' + (falta.length ? 'Antes precisa de: ' + falta.map(r => INV6[r].nm).join(', ') + '. ' : '') + 'Custa ' + custoTxt3(I.custo) + '. ' + I.ef }; });
    const j = await list({ x: -OXW() + Math.max(6, (W - 230) / 2), y: 40, w: 230, title: 'Estudar qual peça?', items: os, desc: n => os[n] && os[n].d, descY: 170, allowDisabled: true });
    if (j < 0) continue; const q = os[j].k; if (!podeInv6(q)) { sfx('cancel'); await say('[Ainda não dá: ' + os[j].d.split(') ')[1] + ']', 'sis'); continue; }
    const V3 = vila3(); for (const [m, n] of Object.entries(INV6[q].custo)) V3.mat[m] -= n;
    O.atual = { k: q, fim: dia5() + diasInv6(q) }; vmConstruir(); sfx('item');
    await say('* ' + INV6[q].d.split('. ')[0] + '.'); await say('[Anotei: ' + INV6[q].nm + ', pronto em ' + diasInv6(q) + ' dia' + (diasInv6(q) > 1 ? 's' : '') + ' (contam quando você descansa). — E eu vou ficar de olho na bancada. Alguém precisa garantir que ninguém encoste no banco do motorista.]', 'sis'); salvar3(); return;
  }
}
{ const _vu6 = vmUsar; vmUsar = async function (o) { if (o.k === 'oficina6') return usarOficina6(); if (o.k === 'moinho6') { await say('* A roda gira, o eixo range, e lá dentro duas pedras moem pedra para a estrada e uma serra corta tora sozinha. O mordomo vem conferir a velocidade TODO DIA. Está exata.'); return; } if (o.k === 'carroca6') { await say('* Roda preta, macia, que não racha na pedra. O Zacarias passa a mão nela como quem passa a mão num cavalo.'); return; } return _vu6.apply(this, arguments); }; }

// ---------- a manhã: estudo pronto + o que as invenções rendem por dia ----------
{ const _ds6 = descansar3; descansar3 = async function () {
  const r = await _ds6.apply(this, arguments);
  if (!G.flags.oficina6) return r;
  const O = OFI6(), V3 = vila3(), L = [];
  if (temInv6('engrenagem')) { V3.mat.madeira = (V3.mat.madeira || 0) + 2; V3.mat.pedra = (V3.mat.pedra || 0) + 2; L.push('Moinho: madeira +2, pedra +2'); }
  if (temInv6('estrada')) { G.cobres3 = (G.cobres3 || 0) + 15; L.push('Mercadores de Auren na estrada: +15 cobres'); }
  if (temInv6('radio')) { const s = dia5() % 3, I = itens3(); if (s === 0) { I.frasco = (I.frasco || 0) + 1; L.push('Concha-que-Canta: um frasco de Auren'); } else if (s === 1) { I.tinta = (I.tinta || 0) + 1; L.push('Concha-que-Canta: uma tinta de Auren'); } else { G.cobres3 = (G.cobres3 || 0) + 25; L.push('Concha-que-Canta: 25 cobres de encomenda'); } }
  if (O.atual && dia5() >= O.atual.fim) { const k = O.atual.k; O.feitos[k] = true; O.atual = null; await cenaInvencao6(k); }
  if (L.length) { sfx('item'); await panel(L, { title: 'Manhã no vale', x: -OXW() + Math.max(8, (W - 240) / 2), y: 70, w: 240 }); }
  if (ORD6.every(temInv6) && !G.flags.oficinaTudo6) { G.flags.oficinaTudo6 = true; await cenaOficinaTudo6(); }
  salvar3(); return r;
}; }
const FALA_INV6 = {
  lente: [['Chefe. Olha. — Não precisa soprar. Não precisa de óleo. Não precisa de MIM.', 'osvaldo'], ['* O Osvaldo segura uma pedra de âmbar lapidada. Dentro dela, uma luz branca, parada, que não tremula nem quando venta.'], ['Quarenta anos acendendo lampião. E agora eu faço lampião que acende sozinho. — Eu nunca fiquei tão feliz de perder o emprego.', 'osvaldo']],
  roda: [['* A carroça nova desce a rampa do portão por cima das pedras sem pular. As galinhas nem acordam.'], ['Roda de seiva. A árvore do Musgo. — Ele não fala, mas ele sorriu. Eu vi. Contei para a Cotinha. Agora todo mundo sabe.', 'zacarias'], ['Isso é um PNEU! É um pneu de pau! — Gente, vocês inventaram o pneu de novo.', 'tiago']],
  engrenagem: [['* No rio, uma roda d\'água do tamanho de uma casa gira devagar. Lá dentro, dentes de madeira conversam com dentes de ferro, e uma serra corta tora sem ninguém segurar.'], ['Sessenta voltas por minuto. Exatas. Eu conferi às seis, às nove e ao meio-dia. Vou conferir às três.', 'amp'], ['* O Quirino senta na margem e fica olhando a roda até escurecer. "Um dragão de ferro que bota ovo de pedra", ele diz. Ninguém entende. Ninguém corrige.']],
  buzina: [['* Do alto da torre, a Rita sopra a trompa de bronze. O som dobra três vezes e cai no vale como um trovão educado.'], ['* Todas as galinhas voam. Todos os corvos voam. O Josué derruba a vara no rio e jura que pegou um peixe do tamanho da trompa.'], ['Se um dia vierem de noite, chefe, o vale inteiro acorda junto. — É para isso. Só para isso.', 'rita']],
  radio: [['* Na mesa da Ofélia, uma concha de pedra do tamanho de uma cabeça. Ela chia. Depois, de muito longe, uma voz de Auren: "...alô? Alguém aí? É assim que fala?"'], ['É assim que fala. — Bom dia, Auren. Aqui é o Vale. Por favor, falem devagar e com pontuação.', 'neide'], ['* A Ofélia carimba a concha: VÁLIDA EM QUALQUER MUNDO.']],
  bateria: [['* A forja ruge azul. Faísca sobe em espiral, cheira a chuva antes da chuva.'], ['É um raio dormindo numa caixa. Eu falei. Ninguém acreditou. Agora tem um raio dormindo no FOLE.', 'tiago'], ['O ferro corta mais fundo e pesa menos. — Pega. Duas peças para começar. A lâmina é minha, a cota é de todo mundo.', 'rita'], ['[GANHOU: LÂMINA DE FAÍSCA (arma: Rita/Tiago, +14 ATQ) e COTA ENGRENADA (roupa: +10 DEF, +6 RESIST, +40 PV). Equipe em "Grupo e equipamento".]', 'sis']],
  letreiro: [['* Da prensa sai uma folha. Depois outra igual. Depois cem. "CARTILHA DO VALE — BAÚ se escreve com acento."'], ['Cem crianças lendo a mesma página no mesmo dia. — No mundo de onde eu vim, isso mudou tudo. Vai mudar aqui também.', 'neide'], ['Os setes saem retos na prensa. Eu entorto um por um depois, com o pincel. — Tem coisa que máquina nenhuma faz por você.', 'juvenal']],
  estrada: [['* Do portão até onde a vista alcança: pedra batida, lisa, com uma faixa de cal no meio que o Tiago fez questão de pintar.'], ['No primeiro dia, três carroças de Auren. No segundo, onze. No terceiro, uma da Coroa, com um homem que mediu a estrada com uma corda e foi embora sem falar com ninguém.', 'zacarias'], ['Deixa medir. — A estrada é nossa. O que passa nela é que escolhe para onde vai.', 'me']]
};
async function cenaInvencao6(k) {
  const I = INV6[k];
  cena3(t => bgVale3(t, 'manha'), [atorEu(100, 176), atorLume3(134, 172)]); await fadeIn(14);
  await say('* De manhã cedo, batem na porta da Casa do Baú. É a oficina inteira, com cara de quem não dormiu.');
  for (const [s, w] of FALA_INV6[k]) await say(s, w);
  if (k === 'bateria') { darEquip3('laminaFaisca6'); darEquip3('cotaEngrenada6'); }
  await say('[INVENÇÃO DO VALE: ' + I.nm.toUpperCase() + ' (estudando ' + I.peca + '). ' + I.ef + ']', 'sis');
  vmConstruir(); await fadeOut(12);
}
async function cenaOficinaTudo6() {
  G.humano3 = true;
  cena3(t => bgVale3(t, 'tarde'), [atorEu(100, 176), atorLume3(134, 172)]); await fadeIn(16);
  await say('* No fim da tarde, o Tiago entra no ônibus sozinho. Você vai atrás.');
  await say('* Lá dentro, tudo como sempre. Os bancos, o rádio, a alavanca da porta. Faltam pedaços que viraram moinho, trompa, lente e estrada. O resto está intacto.');
  await say('* O banco do motorista, gasto no formato de alguém. O boné azul no painel, aba virada para a janela. Ninguém mexeu. Ninguém nunca vai mexer.');
  await say('Lá fora tem moinho, tem estrada, tem trompa, tem criança lendo cartilha. — Saiu tudo daqui. Desse ônibus velho.', 'tiago');
  await say('...', 'tiago');
  await say('Ele sempre deixava tudo funcionando. — Tá tudo funcionando.', 'tiago');
  await say('* Ele desce. Você fica mais um minuto. Lá fora, a trompa toca o fim do dia, o moinho gira, e as luzes de pedra acendem uma por uma, sem ninguém precisar acender.');
  await say('[O VALE já não é uma vila de vela. Auren manda aprendiz. A Coroa manda medir. Ninguém sabe ainda o que fazer com um lugar que aprende com um dragão de ferro.]', 'sis');
  await fadeOut(16);
}

// ---------- os efeitos na luta ----------
{ const _ex6 = expedicao3; expedicao3 = async function (k) {
  const V3 = vila3(), m0 = Object.assign({}, V3.mat), h0 = hora3();
  const r = await _ex6.apply(this, arguments);
  if (temInv6('roda')) { const L = []; for (const m in V3.mat) if ((V3.mat[m] || 0) > (m0[m] || 0)) { V3.mat[m]++; L.push(MAT3[m].nm + ' +1'); } if (L.length) await panel(['Carroça de roda de seiva: coube mais.', ...L.map(s => '  ' + s)], { title: 'Roda de Seiva', x: -OXW() + Math.max(8, (W - 220) / 2), y: 70, w: 220 }); }
  if (temInv6('estrada') && hora3() - h0 >= 180) G.hora3 = hora3() - 60;
  return r;
}; }
{ const _ar6 = arena3; arena3 = function (cfg) {
  const p = _ar6.apply(this, arguments);
  if (AR && G.flags.oficina6) {
    if (temInv6('buzina')) AR.tensao = Math.min(100, (AR.tensao || 0) + 10);
    const h = (((cfg.hora != null ? cfg.hora : hora3()) % 1440) + 1440) % 1440 / 60;
    if (temInv6('lente') && (h >= 19 || h < 6)) for (const u of AR.u) if (u.lado === 'e') u.st.revelado = 99;
  }
  return p;
}; }
{ const _vt6 = vitoria3; vitoria3 = async function (A) {
  if (!temInv6('letreiro')) return _vt6.apply(this, arguments);
  const ids = [...new Set(A.u.filter(u => u.lado === 'e').map(u => u.id))], bak = {}; for (const id of ids) { bak[id] = XP3[id]; XP3[id] = Math.round((XP3[id] || 20) * 1.1); }
  try { return await _vt6.apply(this, arguments); } finally { for (const id of ids) { if (bak[id] === undefined) delete XP3[id]; else XP3[id] = bak[id]; } }
}; }

// ---------- a cena: O CONSELHO DO MOTOR ----------
HIST_EXTRA3.push(() => { const F = G.flags; if (!F.ruas31 || !F.casaBau6 || F.oficina6) return null; return { nm: 'O Conselho do Motor', d: 'Cinco pessoas, um caderno e uma corda de medir esperam na porta do ônibus.', run: cenaConselho6 }; });
async function cenaConselho6() {
  G.humano3 = true;
  cena3(t => bgVale3(t, 'noite'), [atorEu(96, 176), atorLume3(130, 172), { x: 176, y: 178, img: t => grande5(pessoa5(M3.zacarias, 0, 'f', 'parado')) }, { x: 204, y: 178, img: t => grande5(pessoa5(M3.osvaldo, 0, 'f', 'parado')) }]); await fadeIn(16);
  await say('* Noite de rádio. Quando a música acaba e o vale vai dormir, cinco pessoas ficam: o Mestre Zacarias, o Seu Osvaldo, a Profª Neide, o Tiago e ' + (G.flags.nomeAmp3 || 'o mordomo') + ', o mordomo-ampulheta, de luvas.');
  await say('* O Zacarias tem um caderno. O Osvaldo tem uma lupa. O mordomo tem uma corda de medir. A Neide tem uma LISTA.');
  await say('Chefe. A gente quer abrir o ônibus. — Não QUEBRAR. Abrir. Olhar. Entender.', 'zacarias');
  await say('A Coroa mandou medir ele com uma corda. A gente quer medir com a cabeça.', 'osvaldo');
  await say('Eu já o conheço por dentro. Eu cobrava a passagem. — Eu posso dizer o nome de cada coisa. O que ela FAZ, aí é com eles.', 'tiago');
  await say('Então diz.', 'me');
  await say('Isso aqui na frente é o FAROL.', 'tiago');
  await say('Um sol de vidro. Que não queima ninguém.', 'osvaldo');
  await say('A roda preta é o PNEU.', 'tiago');
  await say('Uma roda que RESPIRA. Eu apertei. Ela me empurrou de volta.', 'zacarias');
  await say('Embaixo do capô tem o MOTOR. Engrenagem, pistão, um monte de dente.', 'tiago');
  await say('Dentes que conversam com dentes. Um relógio que resolveu TRABALHAR. — Com sua licença, eu gostaria de passar o resto da vida olhando para isso.', 'amp');
  await say('O RÁDIO. A BUZINA. A BATERIA. O LETREIRO. — E a estrada... a estrada de onde ele veio era lisa. Sem buraco.', 'tiago');
  await say('Uma concha que canta. A voz do dragão. Um raio dormindo numa caixa. Letras que acendem sozinhas. — Eu anotei TUDO. Em ordem alfabética e por prioridade.', 'neide');
  await say('[Eles não querem copiar o ônibus. Eles querem APRENDER com ele. É diferente. É assim que um lugar vira um reino.]', 'sis');
  await say('...Podem abrir. Com uma condição.', 'me');
  await say('* Todo mundo fica quieto.');
  await say('O banco do motorista fica onde está. O boné fica no painel. Ninguém senta. Ninguém mexe. Ninguém estuda.', 'me');
  await say('* O Tiago abaixa a cabeça. Quando levanta, está sorrindo de um jeito que dói.');
  await say('Ele ia gostar disso. — Ele sempre deixava tudo funcionando. A gente só vai continuar de onde ele parou.', 'tiago');
  await say('* O Zacarias tira o chapéu. O Osvaldo tira a boina. O mordomo, que não tem chapéu, faz uma reverência para o banco vazio. Ninguém explica nada. Ninguém precisa.');
  await fadeOut(20);
  G.flags.oficina6 = true; OFI6(); vmConstruir();
  cena3(t => bgVale3(t, 'manha'), [atorEu(100, 176), atorLume3(134, 172)]); await fadeIn(16);
  await say('* Três dias depois, do lado do ônibus: a OFICINA DO 31. Galpão de tábua com telhado de ardósia, portão que abre inteiro e, pendurado na fachada, um PNEU velho com "31" pintado pelo Juvenal. O 1 está reto. O 3 está torto.');
  await say('* Na porta, uma tabuleta: "AQUI SE APRENDE COM O DRAGÃO DE FERRO. Não sentar no banco do motorista."');
  await say('[A OFICINA DO 31 é sua. Você escolhe a peça do ônibus, eles estudam. Custa material e DIAS, que contam quando você descansa, e é uma de cada vez na bancada. — Cada invenção muda o vale e ajuda nas lutas. Eu sei porque eu já li as anotações da Neide. Todas. Com a letra dela, levou a noite inteira.]', 'sis');
  await fadeOut(12); salvar3();
  return 'saiu';
}
