// ================= O FILHOTE (nasce no Cap. 4; criatura-estrela do Baú Domador) =================
// Bíblia: "O FILHOTE nasce no meio da T3 e vira a criatura-estrela do Baú Domador. Elemento definido pela escolha/
// ambiente". Aqui: o elemento = afinidade maior do ovo (afMaior3); o nome é do jogador; ele vive em G.grupo3 (id
// 'filhote'), luta SEMPRE junto (4ª unidade, fora da formação), ganha XP como todo mundo e cresce de tamanho por nível.
// Quem esfriou o ovo (frio > 0) ganha um filhote mais calado (falas) e um pouco de resistência a frio.
const EL_FILHOTE3 = {
  brasa: { nm: 'Brasa', corpo: '#c8502a', barriga: '#ffb060', brilho: '#ffd070', tipo: 'brasa' },
  luz: { nm: 'Luz', corpo: '#d8c890', barriga: '#fff8e0', brilho: '#ffffff', tipo: 'luz' },
  geada: { nm: 'Geada', corpo: '#6aa8d0', barriga: '#e0f4ff', brilho: '#c8f0ff', tipo: 'geada' },
  faisca: { nm: 'Faísca', corpo: '#6a4ab0', barriga: '#c8b0ff', brilho: '#f0e0ff', tipo: 'faisca' },
  ambar: { nm: 'Âmbar', corpo: '#c88a2a', barriga: '#ffd890', brilho: '#ffe8b0', tipo: 'luz' }
};
const filhote3 = () => (G.grupo3 || []).find(m => m.id === 'filhote');
const elF3 = () => (filhote3() && filhote3().el) || afMaior3();
function filhoteArt3(f, el = elF3(), est = '', k = 1) {
  const kk = 'fil' + el + (f % 4) + est + k; if (A3[kk]) return A3[kk];
  const E = EL_FILHOTE3[el] || EL_FILHOTE3.ambar, C = ramp(E.corpo), B = ramp(E.barriga), b = [0, 1, 1, 0][f % 4], ab = est === 'atk';
  const P = new Pix(26, 22);
  P.poly([[3, 15], [0, 10 + b], [2, 9 + b], [7, 14]], C[1]);                          // rabo
  P.ball(12, 15, 7, 5, C, { amb: 0.4 }); P.ball(12, 17, 4, 3, B);                       // corpo e barriga
  P.rect(8, 18, 2, 3, C[1]); P.rect(14, 18, 2, 3, C[1]);                                // patas
  const w = f % 2 ? -2 : 0; P.poly([[9, 11], [5, 4 + w], [12, 9]], C[2]); P.poly([[13, 10], [17, 3 + w], [16, 10]], C[2]); P.line(9, 10, 6, 5 + w, E.brilho);   // asinhas
  P.ball(19, 9 - b, 5, 4, C, { amb: 0.35 }); P.rect(21, 10 - b, 4, 2, C[1]);           // cabeça e focinho
  P.p(17, 4 - b, '#f0e8d0'); P.p(20, 4 - b, '#f0e8d0');                                  // chifrinhos
  P.rect(19, 8 - b, 2, 2, '#1a1418'); P.p(19, 8 - b, '#ffffff');                        // olho grande
  if (ab) { P.rect(22, 12 - b, 3, 1, '#2a1418'); P.p(25, 11 - b, E.brilho); P.p(25, 13 - b, E.brilho); }
  for (let i = 0; i < 3; i++) P.p(8 + i * 3, 11 + (i % 2), B[3]);                       // espinhos das costas
  const c = P.outline().canvas();
  if (k === 1) return A3[kk] = c;
  const d = mk(26 * k, 22 * k), x = d.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(c, 0, 0, 26 * k, 22 * k); return A3[kk] = d;
}
function sprFilhote3(t, s) { const m = filhote3(), k = m && m.lv >= 12 ? 2 : 1; return filhoteArt3(Math.floor(t / 14), elF3(), s, 1 + (k > 1 ? 0 : 0)); }
// nasce: entra no grupo com nível fixo de filhote (cresce rápido: XP de filhote é metade)
function nasceFilhote3(nome) {
  if (filhote3()) return filhote3();
  const el = afMaior3(), O = ovo3(), lv = 6 + Math.min(6, Math.floor(O.cuidado / 60));
  const base = G.grupo3.find(m => m.id === 'lume') || G.grupo3[0];
  const m = { id: 'filhote', nome, el, lv, mhp: 300 + lv * 22, mmp: 40 + lv * 3, atkF: 30 + lv * 3, atkM: 34 + lv * 3, defF: 24 + lv * 2, defM: 26 + lv * 2, vel: 14, ten: 6 + Math.floor(lv / 3), des: 12, dom: 3, ps: 4, papel: 'Filhote de dragão de ' + EL_FILHOTE3[el].nm + '. Pequeno, rápido, e cresce lutando.', frio: O.frio || 0 };
  G.grupo3.push(m); G.flags.filhote3 = true; return m;
}
ARMA3.filhote = { nm: 'Mordidinha', min: 1, max: 1, forma: 'unico', pow: 0.85 };
PASSOS3.filhote = 4;
// técnicas por elemento (o mesmo Sopro muda de cara); Tensão
Object.assign(TEC3, {
  soproBrasa: { quem: 'filhote', elF: 'brasa', lv: 1, nm: 'Sopro de Brasa', ac: 4, t: 20, pm: 0, alc: [1, 2], alvo: 'ini', d: 'Fogo no alvo e metade nos inimigos colados nele; pode queimar.',
    run: async (u, o) => { TIPO3 = 'brasa'; await golpe(u, o, 1.0, true); for (const q of AR.u.slice()) if (q !== o && q.lado === 'e' && q.hp > 0 && ad(q, o) === 1) await golpe(u, q, 0.5, true); if (o.hp > 0) aplicarEst3(o, 'queimando', 2, 50); TIPO3 = 'fisico'; } },
  clarao: { quem: 'filhote', elF: 'luz', lv: 1, nm: 'Clarão', ac: 4, t: 20, pm: 0, alvo: 'si', d: 'Brilha: luz em todo inimigo a até 2; pode deixar tonto.',
    run: async (u) => { TIPO3 = 'luz'; for (const q of AR.u.slice()) if (q.lado === 'e' && q.hp > 0 && ad(q, u) <= 2) { await golpe(u, q, 0.7, true); if (q.hp > 0) aplicarEst3(q, 'tonto', 1, 40); } TIPO3 = 'fisico'; } },
  soproGeada: { quem: 'filhote', elF: 'geada', lv: 1, nm: 'Sopro de Geada', ac: 4, t: 20, pm: 0, alc: [1, 3], alvo: 'ini', d: 'Frio em linha no alvo; deixa LENTO (e às vezes congela).',
    run: async (u, o) => { TIPO3 = 'geada'; await golpe(u, o, 0.9, true); if (o.hp > 0) { aplicarEst3(o, 'lento', 2, 80); aplicarEst3(o, 'congelado', 1, 25); } TIPO3 = 'fisico'; } },
  faiscaSalta: { quem: 'filhote', elF: 'faisca', lv: 1, nm: 'Faísca Saltitante', ac: 4, t: 20, pm: 0, alc: [1, 3], alvo: 'ini', d: 'Raio que pula: x0,8 no alvo, depois em até 2 inimigos perto (x0,6 e x0,4).',
    run: async (u, o) => { TIPO3 = 'faisca'; let at = o, pw = 0.8; const ja = new Set(); for (let i = 0; i < 3 && at; i++) { ja.add(at); await golpe(u, at, pw, true); pw -= 0.2; const prox = AR.u.filter(q => q.lado === 'e' && q.hp > 0 && !ja.has(q) && ad(q, at) <= 2).sort((a, b) => ad(a, at) - ad(b, at))[0]; at = prox; } TIPO3 = 'fisico'; } },
  ambarMorno: { quem: 'filhote', elF: 'ambar', lv: 1, nm: 'Âmbar Morno', ac: 3, t: 20, pm: 0, alc: [0, 2], alvo: 'ali', d: 'Abraça um aliado com calor de âmbar: cura 22% e dá VELA.',
    run: async (u, o) => { const h = Math.round(o.mhp * 0.22); o.hp = Math.min(o.mhp, o.hp + h); o.st.vela = 1; num(o, '+' + h, '#ffd890'); sfx('heal'); } },
  rugidinho: { quem: 'filhote', lv: 1, nm: 'Rugidinho', ac: 2, t: 0, pm: 0, rec: 3, alvo: 'si', d: 'Um rugido do tamanho dele. O grupo ri: +12 de Tensão.',
    run: async (u) => { tensao3(12); num(u, 'RAWR', EL_FILHOTE3[u.el || 'ambar'].brilho); sfx('blip', 900); } }
});
{ const _tdF = tecsDe3; tecsDe3 = function (u) { return _tdF.apply(this, arguments).filter(k => { const T = TEC3[k]; return !T.elF || (u && u.el === T.elF); }); }; }
// cresce: aos nível 12 dobra de tamanho na arena (um dragão de verdade, ainda pequeno)
{ const _spF = sprFilhote3; sprFilhote3 = function (t, s) { const m = filhote3(), big = m && m.lv >= 12; const c = filhoteArt3(Math.floor(t / 14), elF3(), s, 1); if (!big) return c; const kk = 'filG' + elF3() + (Math.floor(t / 14) % 4) + s; if (A3[kk]) return A3[kk]; const d = mk(39, 33), x = d.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(c, 0, 0, 39, 33); return A3[kk] = d; }; }
// na sede: o filhote anda pelo vale; o "O ovo" vira "O filhote"
SEDE_ATORES3.push(at => { if (filhote3()) at.push({ x: 132, y: 180, img: t => filhoteArt3(Math.floor(t / 14), elF3(), '', 1) }); });
{ const i = SEDE_EXTRA3.findIndex(x => x.k === 'ovo'); if (i >= 0) SEDE_EXTRA3[i].cond = () => temOvo3() && !filhote3(); }
SEDE_EXTRA3.push({ k: 'filhoteV', label: 'O filhote', d: 'Ver o filhote: nível, elemento e o que ele sabe fazer.', cond: () => !!filhote3(), run: async () => {
  const m = filhote3(), E = EL_FILHOTE3[m.el];
  await panel([m.nome + ' · dragão de ' + E.nm + ' · Nv ' + m.lv, 'PV ' + m.mhp + '  ATQ ' + m.atkF + '  MAG ' + m.atkM + '  DEF ' + m.defF, 'Técnicas: ' + tecsDe3(m).map(k => TEC3[k].nm).join(', '), m.lv >= 12 ? 'Já cresceu: ocupa mais espaço na arena e bate mais.' : 'No nível 12 ele cresce.'], { title: 'O filhote', x: -OXW() + Math.max(8, (W - 260) / 2), y: 60, w: 260 });
  const L = { brasa: ['* Ele dorme encostado na forja. A Rita finge que não gosta. Ela deixa o fole soprando de leve.', '* Ele tentou acender a fogueira sozinho. Acendeu o rabo do bode. Ninguém se machucou. O bode não perdoa.'], luz: ['* Ele brilha quando a Lume canta. Quando ela para, ele bate o focinho na mão dela até ela voltar.', '* De noite ele fica no alto da torre de vigia. A torre agora não precisa de lampião.'], geada: ['* Ele gosta do riacho. Ele congela uma pedra, empurra pra você, e espera você jogar de volta.', '* A Zélia usa ele pra gelar a nata do Afonso. Ele aceita o pagamento em nata.'], faisca: ['* O cabelo de todo mundo no vale está meio em pé desde que ele nasceu.', '* Quando chove, ele sobe na paliçada e late para o céu. O céu responde. Ele fica orgulhoso.'], ambar: ['* Ele dorme dentro de você. Literalmente. Ele entra na tampa e dorme perto da voz de âmbar.', '* Quando alguém se machuca, ele vai até lá, senta em cima do machucado e fica quentinho. Funciona.'] }[m.el];
  await say(L[(G.flags.filVisto3 = (G.flags.filVisto3 || 0) + 1) % L.length]);
  if (m.frio && G.flags.filVisto3 % 3 === 0) await say('* Às vezes ele fica muito quieto, olhando pro nada, com as escamas meio frias. Ele lembra de alguma coisa. Você também.');
} });
