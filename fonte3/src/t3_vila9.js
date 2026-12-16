// ================= VILA 9 (pedidos do usuário: "não consigo encontrar a opção de editar a formação do grupo"; "forja da Rita,
// não consigo ver a opção de forjar itens"; "trabalhe no interior das construções da vila, para poder andar e explorar por dentro")
// 1) FORMAÇÃO: tela nova com os cartões animados (o baú fixo + escolher 2), no menu do vale (logo depois do Grimório), na
//    mesa do Barracão e no submenu "Formação e criaturas". Quando o Tiago entra, a moça avisa onde fica.
// 2) A FORJA DA RITA: forjar equipamentos com MATERIAIS do vale (madeira, pedra, ferro, couro) e cobres. Receitas por fase da
//    história (Couro e Ferro / Aço do Vale / Placas / Anã depois de Fundo-de-Forja) + as de FAÍSCA (com a Forja de Faísca).
// 3) INTERIORES: Barracão, Forja da Rita, Cozinha do Afonso, Tenda do Otávio e as casas dos moradores viraram salas onde se
//    ANDA. Os móveis fazem as coisas (cama = descansar, baú = equipamento, mesa do mapa = formação, livro = salvar, bigorna =
//    forjar, caldeirão = sopa do dia, estante = Batizar...). Quem trabalha ali fica lá dentro de dia; nas casas, os moradores
//    à noite. Sai pela porta (embaixo) ou com B.

// ---------- 1) FORMAÇÃO ----------
function telaFormacao7() {
  return new Promise(res => {
    const outros = G.grupo3.filter(m => m.id !== 'bau' && m.id !== 'filhote'), esc = G.grupo3.filter(m => m.id !== 'bau' && m.id !== 'filhote').slice(0, 2).map(m => m.id);
    const cards = [G.grupo3.find(m => m.id === 'bau'), ...outros]; let sel = Math.min(1, cards.length - 1), t = 0, aviso = 0;
    const w = { type: 'formacao7',
      update() { t++; if (aviso > 0) aviso--;
        if (navp('left')) { sel = (sel + cards.length - 1) % cards.length; sfx('move'); } if (navp('right')) { sel = (sel + 1) % cards.length; sfx('move'); }
        if (btnp('a')) { const m = cards[sel]; if (m.id === 'bau') { sfx('cancel'); aviso = 60; return; } if (esc.includes(m.id)) esc.splice(esc.indexOf(m.id), 1); else { if (esc.length >= 2) esc.shift(); esc.push(m.id); } sfx('item'); }
        if (btnp('b') || btnp('menu')) { if (esc.length !== 2) { sfx('cancel'); aviso = 90; return; }
          const bau = G.grupo3.find(m => m.id === 'bau'), s = esc.map(k => G.grupo3.find(m => m.id === k)), resto = G.grupo3.filter(m => m !== bau && !s.includes(m));
          G.grupo3 = [bau, ...s, ...resto]; sfx('select'); try { salvar3(); } catch (e) { } closeWin(this); res(); } },
      draw() { try { this._d(); } catch (e) { console.error('form7', e); bx.globalAlpha = 1; } },
      _d() {
        dimTela7(); const { Wd, Hd, X, Y } = moldura7(), n = cards.length, gap = 4, cw = Math.floor((Wd - 16 - gap * (n - 1)) / n), ch = 132;
        bx.fillStyle = '#0e0a1a'; bx.fillRect(X + 2, Y + 2, Wd - 4, Hd - 4); box(X, Y, Wd, Hd);
        txtCabe7('Formação: o baú + 2', X + 8, Y + 6, Wd - 60, { col: UIC.line }); txt(esc.length + '/2', X + Wd - 8, Y + 6, { align: 'right', col: esc.length === 2 ? '#8aff9a' : '#ffb0a0' });
        cards.forEach((m, i) => { const cx = X + 8 + i * (cw + gap), cy = Y + 22, on = i === sel, dentro = m.id === 'bau' || esc.includes(m.id);
          bx.fillStyle = dentro ? 'rgba(60,90,70,0.55)' : 'rgba(30,26,44,0.8)'; bx.fillRect(cx, cy, cw, ch);
          bx.strokeStyle = on ? '#ffd060' : dentro ? '#8aff9a' : '#4a4060'; bx.lineWidth = on ? 2 : 1; bx.strokeRect(cx + 0.5, cy + 0.5, cw - 1, ch - 1);
          const c0 = sprMembro7(m.id, dentro ? t : 0), c = c0 && (c0.height > 70 || cw < 70 ? meia(c0) : c0);
          if (c) { const s = Math.min(1, (cw - 6) / c.width, 80 / c.height); bx.globalAlpha = dentro ? 1 : 0.55; bx.drawImage(c, Math.round(cx + cw / 2 - c.width * s / 2), Math.round(cy + 92 - c.height * s), Math.round(c.width * s), Math.round(c.height * s)); bx.globalAlpha = 1; }
          txtCabe7(m.id === 'bau' ? G.name : m.nome, cx + 4, cy + 98, cw - 8, { col: on ? '#ffffff' : '#c8d4dc' });
          txtCabe7('Nv ' + m.lv, cx + 4, cy + 109, cw - 8, { col: '#8a8099' });
          bx.fillStyle = 'rgba(255,255,255,0.1)'; bx.fillRect(cx + 4, cy + 121, cw - 8, 3); bx.fillStyle = '#6ad06a'; bx.fillRect(cx + 4, cy + 121, Math.round((cw - 8) * Math.max(0, Math.min(1, m.hp / m.mhp))), 3);
          const tag = cw < 74 ? (m.id === 'bau' ? 'FIXO' : dentro ? 'TIME' : 'FORA') : (m.id === 'bau' ? 'SEMPRE' : dentro ? 'NO TIME' : 'RESERVA'); bx.fillStyle = m.id === 'bau' ? '#5a4a20' : dentro ? '#2a6a3a' : '#3a3448'; const tw = Math.min(cw - 6, lineW(rich(tag)) + 6); bx.fillRect(Math.round(cx + cw / 2 - tw / 2), cy + 3, tw, 10); txtCabe7(tag, Math.round(cx + cw / 2 - tw / 2 + 3), cy + 4, tw - 4, { col: '#ffffff' }); });
        const m = cards[sel], DY = Y + 22 + ch + 8, DW = Wd - 16;
        bx.fillStyle = 'rgba(143,227,216,0.25)'; bx.fillRect(X + 6, DY - 4, Wd - 12, 1);
        const papel = (PAPEL3[m.id] && PAPEL3[m.id].papel) || '';
        const d = aviso > 0 ? (m.id === 'bau' && esc.length === 2 ? 'O baú vai sempre. Escolha os outros dois.' : esc.length !== 2 ? 'Escolha DOIS para sair com o baú (A marca e desmarca).' : 'O baú vai sempre.') : (m.id === 'bau' ? 'O baú vai sempre. ' : '') + papel + (filhote3 && filhote3() ? ' O filhote vai sempre junto, além dos três.' : '');
        txtLinhas7(d, X + 8, DY, DW, 4, { col: aviso > 0 ? '#ffb0a0' : '#c8d4dc', lh: 10 });
        txtCabe7('{c}◄►{/} escolher  {c}A{/} pôr/tirar  {c}B{/} pronto', X + 8, Y + Hd - 14, DW, { col: '#9aa8b4' });
      } };
    openWin(w);
  });
}
telaFormacao3 = telaFormacao7;
SEDE_EXTRA3.splice(3, 0, { k: 'formacao9', label: 'Formação', d: 'Quem sai com o baú: ele vai sempre, mais dois.', cond: FORMA_OK3, run: telaFormacao7 });
async function avisoFormacao9() { if (!FORMA_OK3() || G.flags.avisoForm9b) return; G.flags.avisoForm9b = true; await say('[Agora vocês são mais de três. Na luta saem o baú e mais DOIS. Quem escolhe é você: MENU do vale > FORMAÇÃO (ou a mesa do mapa, dentro do Barracão).]', 'sis'); }

// ---------- 2) A FORJA DA RITA ----------
const NOME_MAT9 = { madeira: 'madeira', pedra: 'pedra', ferro: 'ferro', couro: 'couro' };
const ST_NOME9 = { atk: 'ATQ', def: 'DEF', mag: 'MAG', mdef: 'RESIST', mhp: 'PV', mmp: 'PM', spd: 'VEL' };
const FORJA9 = [
  // fase 0: desde o começo
  { k: 'f9laminaBatida', fase: 0, nm: 'Lâmina de Ferro Batido', slot: 'arma', who: ['rita', 'tiago'], mod: { atk: 6 }, custo: { ferro: 4, madeira: 1 }, c: 60, d: 'A primeira coisa que a Rita forjou no vale. Torta. Funciona.' },
  { k: 'f9couraca', fase: 0, nm: 'Couraça de Couro Fervido', slot: 'roupa', who: ['bau', 'lume', 'rita', 'tiago'], mod: { def: 6, mhp: 40 }, custo: { couro: 4, ferro: 1 }, c: 50, d: 'Couro fervido na cera até ficar duro como madeira.' },
  { k: 'f9elmo', fase: 0, nm: 'Elmo de Pedra-Liga', slot: 'cabeca', who: ['bau', 'lume', 'rita', 'tiago'], mod: { def: 4, mdef: 4 }, custo: { pedra: 4, ferro: 2 }, c: 50, d: 'Pedra do rio derretida com ferro. Pesa, mas pesa do lado certo.' },
  { k: 'f9cintaBau', fase: 0, nm: 'Cinta de Ferro', slot: 'amuleto', who: ['bau'], mod: { def: 5, mhp: 50 }, custo: { ferro: 5, couro: 1 }, c: 60, d: 'Uma cinta em volta da tampa. "Para você não abrir sem querer." — Rita.' },
  // fase 1: depois do Cap. 3
  { k: 'f9lancaFreixo', fase: 1, nm: 'Lança de Freixo Temperado', slot: 'arma', who: ['rita'], mod: { atk: 10, spd: 1 }, custo: { madeira: 6, ferro: 6 }, c: 140, d: 'Freixo do bosque e ponta temperada no óleo. A Rita testou em três troncos.' },
  { k: 'f9marteloGuerra', fase: 1, nm: 'Martelo de Campanha', slot: 'arma', who: ['tiago'], mod: { atk: 12, def: 2 }, custo: { ferro: 8, pedra: 3 }, c: 150, d: 'Pesado, simples, sem brasão de ninguém. O Tiago pediu assim.' },
  { k: 'f9diadema', fase: 1, nm: 'Diadema de Âmbar Polido', slot: 'cabeca', who: ['lume'], mod: { mag: 8, mmp: 20 }, custo: { pedra: 5, ferro: 2 }, c: 140, d: 'Âmbar do rio, polido até a luz da Lume passar por dentro.' },
  { k: 'f9ferragens', fase: 1, nm: 'Ferragens Reforçadas', slot: 'amuleto', who: ['bau'], mod: { def: 8, mhp: 70, atk: 2 }, custo: { ferro: 7, couro: 3 }, c: 150, d: 'Cantoneiras novas para a tampa. Os dentes ficam mais firmes também.' },
  // fase 2: depois do Cap. 5
  { k: 'f9placas', fase: 2, nm: 'Armadura de Placas do Vale', slot: 'roupa', who: ['rita', 'tiago'], mod: { def: 14, mdef: 6, mhp: 80 }, custo: { ferro: 12, couro: 6 }, c: 260, d: 'Placas batidas uma por uma, com a marca do vale: uma tampa com dentes.' },
  { k: 'f9manto', fase: 2, nm: 'Manto de Couro Encerado', slot: 'roupa', who: ['bau', 'lume'], mod: { mdef: 12, mag: 6, def: 4 }, custo: { couro: 10, pedra: 4 }, c: 260, d: 'Encerado com a cera das velas da Lume. Escorre magia como água.' },
  { k: 'f9lancaFarol', fase: 2, nm: 'Lança do Farol', slot: 'arma', who: ['rita'], mod: { atk: 15, spd: 2 }, custo: { ferro: 12, madeira: 6 }, c: 300, d: 'A melhor lança que a Rita já fez. Ela não deixa ninguém tocar.' },
  // fase 3: depois de Fundo-de-Forja (técnica anã)
  { k: 'f9espadaFundo', fase: 3, nm: 'Espada do Fundo', slot: 'arma', who: ['tiago', 'rita'], mod: { atk: 20, def: 4 }, custo: { ferro: 16, pedra: 6 }, c: 420, d: 'Com o jeito anão que o Durgo ensinou à Rita: dobrar o aço doze vezes.' },
  { k: 'f9runas', fase: 3, nm: 'Ferragens Rúnicas', slot: 'amuleto', who: ['bau'], mod: { def: 12, mdef: 10, atk: 6 }, custo: { ferro: 14, couro: 6 }, c: 420, d: 'Runas anãs batidas a frio na ferragem da tampa. Brilham quando você morde.' },
  { k: 'f9coroaVela', fase: 3, nm: 'Coroa de Pavio', slot: 'cabeca', who: ['lume'], mod: { mag: 14, mmp: 30, mdef: 6 }, custo: { ferro: 6, pedra: 8 }, c: 400, d: 'Um aro de ferro anão com sete pavios. A Lume acende os sete de uma vez quando está feliz.' },
  // com a Forja de Faísca (invenção)
  { k: 'f9anelFaisca', fase: 0, inv: 'bateria', nm: 'Anel de Faísca', slot: 'amuleto', who: ['bau', 'lume', 'rita', 'tiago'], mod: { atk: 4, mag: 4, spd: 2 }, custo: { ferro: 6, pedra: 3 }, c: 180, d: 'Um raio pequeno dormindo num anel. Faz cócegas.' },
  { k: 'f9lancaRaio', fase: 2, inv: 'bateria', nm: 'Lança-Raio', slot: 'arma', who: ['rita'], mod: { atk: 13, mag: 8, spd: 2 }, custo: { ferro: 10, pedra: 6, couro: 2 }, c: 320, d: 'A ponta guarda a faísca da bateria. Quando bate, estala.' }
];
for (const R of FORJA9) EQ3[R.k] = { nm: R.nm, slot: R.slot, who: R.who, mod: R.mod, fx: [], d: R.d + ' ' + Object.entries(R.mod).map(([a, v]) => '+' + v + ' ' + ST_NOME9[a]).join(', ') + '. (Forjado no vale.)' };
const faseForja9 = () => G.flags.c6Martelo ? 3 : G.flags.c5Fim3 ? 2 : G.flags.c3Fim3 ? 1 : 0;
const temMat9 = R => Object.entries(R.custo).every(([m, n]) => (vila3().mat[m] || 0) >= n) && (G.cobres3 || 0) >= R.c;
async function telaForja9() {
  for (;;) {
    const fase = faseForja9(), L = FORJA9.filter(R => R.fase <= fase && (!R.inv || (typeof temInv6 === 'function' && temInv6(R.inv))));
    const M = vila3().mat, tem = 'Você tem: ' + Object.keys(NOME_MAT9).map(m => (M[m] || 0) + ' ' + NOME_MAT9[m]).join(', ') + ', ' + (G.cobres3 || 0) + 'c.';
    const its = L.map(R => ({ label: R.nm, right: R.c + 'c', disabled: !temMat9(R), d: Object.entries(R.mod).map(([a, v]) => '+' + v + ' ' + ST_NOME9[a]).join(' ') + ' (' + R.who.map(k => k === 'bau' ? G.name : (G.grupo3.find(m => m.id === k) || { nome: k }).nome).join(', ') + '). Custa ' + Object.entries(R.custo).map(([m, n]) => n + ' ' + NOME_MAT9[m]).join(', ') + ' e ' + R.c + 'c. ' + tem + ((eq3().inv[R.k] || 0) ? ' Já tem ' + eq3().inv[R.k] + '.' : '') }));
    if (fase < 3) its.push({ label: '(mais receitas depois)', disabled: true, d: ['Depois do Capítulo 3 a Rita aprende o aço do vale.', 'Depois do Capítulo 5: placas e a Lança do Farol.', 'Os anões de Fundo-de-Forja ainda guardam o segredo deles.'][fase] });
    const i = await list({ x: -OXW() + Math.max(4, (W - 236) / 2), y: 10, w: 236, maxVis: 9, title: 'Forja da Rita', items: its, desc: n => its[n] && its[n].d, descY: 176, allowDisabled: true });
    if (i < 0 || i >= L.length) return;
    const R = L[i]; if (!temMat9(R)) { sfx('cancel'); await say('Falta material. ' + tem.replace('Você tem', 'Tem') + ' — Expedição traz. Obra também.', 'rita'); continue; }
    for (const [m, n] of Object.entries(R.custo)) M[m] -= n; G.cobres3 -= R.c; darEquip3(R.k); sfx('crit'); shake(3);
    await say(['* Clang. Clang. CLANG. A Rita bate até o ferro desistir de ser outra coisa.', '* O fole sopra, a brasa sobe, a Rita xinga baixinho em três idiomas. Fica pronto.', '* Ela mergulha a peça na água e o vapor sobe como um suspiro.'][(G.flags.forjou9 = (G.flags.forjou9 || 0) + 1) % 3]);
    await say('Pronto: {y}' + R.nm + '{/}. — Equipa lá no baú de equipamento. E não quebra na primeira semana, que eu conto.', 'rita'); salvar3();
  }
}

// ---------- 3) INTERIORES ----------
// mapa: '#' parede, '.' chão, 'D' porta (sai), ',' tapete; móveis em M (x, y, w, h, art, nome, usar)
const INT9 = {
  barracao: { nm: 'Barracão', w: 14, h: 8, chao: '#8a6a48', parede: '#5a4030', mapa: [
    '##############', '##############', '#............#', '#............#', '#....,,,,....#', '#....,,,,....#', '#............#', '######D#######'],
    M: [{ x: 1, y: 2, w: 2, h: 1, a: 'cama', nome: 'Cama', usar: async () => { await descansar3(); return 'saiu'; } }, { x: 1, y: 4, w: 2, h: 1, a: 'cama', nome: 'Cama' }, { x: 1, y: 6, w: 2, h: 1, a: 'cama', nome: 'Cama' },
      { x: 11, y: 2, w: 2, h: 1, a: 'bau', nome: 'Baú de equipamento', usar: () => telaEquip3() }, { x: 5, y: 2, w: 4, h: 1, a: 'mesaMapa', nome: 'Mesa do mapa (formação)', usar: async () => { if (FORMA_OK3()) await telaFormacao7(); else await say('* O mapa do vale aberto na mesa. Por enquanto, saem só vocês três. Quando tiver mais gente, a formação se decide aqui.'); } },
      { x: 12, y: 4, w: 1, h: 2, a: 'estante', nome: 'Livro do vale (salvar)', usar: async () => { salvar3(); sfx('item'); await say('* Você escreve o dia no livro do vale. Salvo.'); } },
      { x: 9, y: 6, w: 2, h: 1, a: 'lareira', nome: 'Lareira', usar: () => say(fase3() === 'noite' ? '* A lareira estala. A Lume, se estivesse aqui, ia sentar perto e fingir que não está com frio.' : '* Cinza de ontem. Alguém deixou uma batata enterrada para depois.') },
      { x: 9, y: 2, w: 1, h: 1, a: 'criaturas', nome: 'Formação e criaturas', usar: async () => { const X = SEDE_EXTRA3.find(q => q.k === 'grupoC'); if (X) await X.run(); } }] },
  forja: { nm: 'Forja da Rita', w: 13, h: 8, chao: '#6a6460', parede: '#4a3a34', quem: () => fase3() !== 'noite' && fase3() !== 'madrugada' ? [{ k: 'rita', x: 6, y: 3 }] : [], mapa: [
    '#############', '#############', '#...........#', '#...........#', '#...........#', '#...........#', '#...........#', '#####D#######'],
    M: [{ x: 1, y: 2, w: 3, h: 2, a: 'fornalha', nome: 'Fornalha', usar: () => say(['* O calor bate na tampa. Dá vontade de ficar.', '* A brasa pisca, como quem reconhece um baú.'][Math.floor(Math.random() * 2)]) },
      { x: 6, y: 2, w: 2, h: 1, a: 'bigorna', nome: 'Bigorna (forjar)', usar: () => telaForja9() }, { x: 10, y: 2, w: 2, h: 1, a: 'rack', nome: 'Armas na parede (equipamento)', usar: () => telaEquip3() },
      { x: 9, y: 5, w: 1, h: 1, a: 'balde', nome: 'Balde de têmpera', usar: () => say('* Água preta de ferro. Seu reflexo é de um baú com fuligem na tampa.') },
      { x: 1, y: 5, w: 2, h: 1, a: 'lenha', nome: 'Lenha e minério', usar: () => say('* ' + Object.keys(NOME_MAT9).map(m => (vila3().mat[m] || 0) + ' de ' + NOME_MAT9[m]).join(', ') + '. É o que tem no vale.') }] },
  cozinha: { nm: 'Cozinha do Afonso', w: 12, h: 8, chao: '#9a7a58', parede: '#6a4a34', quem: () => fase3() !== 'madrugada' ? [{ k: 'afonso', x: 4, y: 3 }] : [], mapa: [
    '############', '############', '#..........#', '#..........#', '#....,,,...#', '#....,,,...#', '#..........#', '#####D######'],
    M: [{ x: 1, y: 2, w: 2, h: 2, a: 'caldeirao', nome: 'Caldeirão (sopa do dia)', usar: async () => { const dia = G.dia3 || 0; if (G.flags.sopa9 === dia) { await say('* O caldeirão está raspado. "Amanhã tem mais", diz um bilhete.'); return; } G.flags.sopa9 = dia; for (const m of G.grupo3) m.hp = Math.min(m.mhp, m.hp + Math.round(m.mhp * 0.5)); G.inspira3 = Math.min(4, (G.inspira3 || 0) + 1); sfx('heal'); await say('* Sopa de raiz, pão de milho e um pedaço de queijo que o Afonso jura que é de cabra. O grupo cura metade da vida. +1 Inspiração. (Uma vez por dia.)'); } },
      { x: 5, y: 4, w: 3, h: 2, a: 'mesa', nome: 'Mesa', usar: () => say('* Farelo de pão e um desenho de baú feito com migalhas. Bem desenhado, até.') },
      { x: 9, y: 2, w: 2, h: 1, a: 'despensa', nome: 'Despensa', usar: () => say('* Raízes, cebolas, um saco de farinha e um pote escrito "NÃO É PARA O BAÚ". Você respeita. Por enquanto.') }] },
  tenda: { nm: 'Tenda do Otávio', w: 11, h: 8, chao: '#7a6a5a', parede: '#5a4a6a', quem: () => fase3() !== 'noite' && fase3() !== 'madrugada' ? [{ k: 'otavio', x: 5, y: 4 }] : [], mapa: [
    '###########', '###########', '#.........#', '#.........#', '#..,,,,,..#', '#..,,,,,..#', '#.........#', '####D######'],
    M: [{ x: 1, y: 2, w: 1, h: 3, a: 'estante', nome: 'Estante de fichas', usar: () => say(['* "Fichas de criatura: por que fecham." Alguém sublinhou "fecham" três vezes.', '* Um livro chamado "Nomes que prendem e nomes que soltam". Está aberto no meio.', '* Uma lista de criaturas que o Otávio já viu. No fim, a lápis: "o baú (?)".'][Math.floor(Math.random() * 3)]) },
      { x: 8, y: 2, w: 2, h: 1, a: 'mesaLivros', nome: 'Mesa de nomes (batizar)', usar: async () => { if (G.flags.c5Batizar3 && typeof telaBatizar3 === 'function') await telaBatizar3(); else await say('* Papéis com nomes riscados e reescritos. "Um dia", diz o Otávio sem levantar a cabeça, "eu te ensino a dar nome. Não hoje."'); } },
      { x: 9, y: 5, w: 1, h: 1, a: 'vela', nome: 'Vela', usar: () => say('* Uma vela que o Otávio não deixa apagar. Ele diz que é para ler. Ele lê pouco à noite.') }] },
  casa: { nm: 'Casa', w: 10, h: 7, chao: '#8a6a4a', parede: '#6a5040', mapa: [
    '##########', '##########', '#........#', '#..,,,...#', '#..,,,...#', '#........#', '###D######'],
    M: [{ x: 1, y: 2, w: 2, h: 1, a: 'cama', nome: 'Cama', usar: () => say('* Uma cama arrumada com um cuidado que dá até vergonha de olhar.') }, { x: 7, y: 2, w: 2, h: 1, a: 'fogao', nome: 'Fogão', usar: () => say('* Uma chaleira morna. Alguém mora aqui e gosta de chá.') },
      { x: 3, y: 3, w: 3, h: 2, a: 'mesa', nome: 'Mesa', usar: () => say('* Uma toalha bordada. No canto, bordado torto: o nome do vale.') }] }
};
// arte dos móveis (cache)
function movelArt9(a, w, h, t) {
  const W0 = w * 16, H0 = h * 16, c = mk(W0, H0 + 8), g = c.getContext('2d'), R = (x, y, ww, hh, col) => { g.fillStyle = col; g.fillRect(x, y, ww, hh); };
  switch (a) {
    case 'cama': R(1, 4, W0 - 2, H0 - 2, '#5a3a22'); R(2, 5, W0 - 4, H0 - 5, '#d8d0c0'); R(2, 5, 9, H0 - 5, '#f0ece4'); R(12, 7, W0 - 14, H0 - 7, '#8a4a5a'); R(12, 7, W0 - 14, 2, '#a85a6a'); break;
    case 'bau': R(2, 4, W0 - 4, H0 - 2, '#6a4422'); R(2, 4, W0 - 4, 5, '#8a5a2a'); R(W0 / 2 - 2, 8, 4, 4, '#ffc040'); R(2, 9, W0 - 4, 1, '#3a2410'); break;
    case 'mesaMapa': case 'mesa': case 'mesaLivros': R(1, 3, W0 - 2, H0 - 3, '#7a5432'); R(1, 3, W0 - 2, 3, '#9a6a3e'); if (a === 'mesaMapa') { R(4, 5, W0 - 8, H0 - 7, '#e8dcc0'); for (let i = 0; i < 4; i++) R(6 + i * 12, 8 + (i % 2) * 3, 6, 1, '#6a8a5a'); R(W0 / 2, 9, 3, 3, '#c83a3a'); } if (a === 'mesaLivros') { R(4, 4, 8, 5, '#c83a3a'); R(14, 5, 8, 4, '#3a6ac8'); R(24, 4, 5, 6, '#e8dcc0'); } if (a === 'mesa') { R(6, 6, 6, 3, '#e8dcc0'); R(W0 - 12, 5, 5, 4, '#c8a060'); } R(3, H0 - 1, 2, 6, '#5a3a22'); R(W0 - 5, H0 - 1, 2, 6, '#5a3a22'); break;
    case 'estante': R(0, 0, W0, H0 + 4, '#5a3a22'); for (let y = 3; y < H0; y += 8) { R(2, y, W0 - 4, 6, '#3a2410'); for (let x = 3; x < W0 - 3; x += 3) R(x, y + 1, 2, 5, ['#c83a3a', '#3a6ac8', '#d8c060', '#4a8a4a'][(x + y) % 4]); } break;
    case 'lareira': R(0, 0, W0, H0 + 2, '#7a6a62'); R(4, 6, W0 - 8, H0 - 4, '#1a1010'); if (fase3() === 'noite' || fase3() === 'tarde') { R(8, H0 - 6, W0 - 16, 4, '#ff8a30'); R(11, H0 - 10, 4, 5, '#ffd060'); R(18, H0 - 9, 3, 4, '#ffb040'); } break;
    case 'criaturas': R(2, 4, W0 - 4, H0 - 2, '#4a6a4a'); R(4, 6, W0 - 8, H0 - 6, '#2a3a2a'); R(6, 8, 3, 3, '#8aff9a'); break;
    case 'fornalha': R(0, 0, W0, H0 + 4, '#5a4a44'); for (let y = 2; y < H0; y += 6) R(0, y, W0, 1, '#4a3a34'); R(8, 10, W0 - 16, H0 - 10, '#1a0a08'); R(10, H0 - 8, W0 - 20, 6, '#ff7a20'); R(14, H0 - 12, 5, 5, '#ffd060'); R(24, H0 - 11, 4, 4, '#ffb040'); break;
    case 'bigorna': R(4, 8, W0 - 8, 5, '#4a4a54'); R(1, 6, W0 - 4, 4, '#6a6a76'); R(W0 - 6, 7, 5, 2, '#6a6a76'); R(10, 13, 12, 6, '#3a3a44'); R(6, 19, 20, 3, '#5a3a22'); break;
    case 'rack': R(0, 2, W0, 2, '#5a3a22'); for (let i = 0; i < 4; i++) { R(4 + i * 7, 4, 2, 12, '#9a9aa8'); R(3 + i * 7, 14, 4, 2, '#5a3a22'); } break;
    case 'balde': R(3, 6, 10, 10, '#5a4a3a'); R(4, 7, 8, 3, '#1a1a24'); break;
    case 'lenha': for (let i = 0; i < 4; i++) R(2, 6 + i * 3, W0 - 6, 3, i % 2 ? '#8a5a2a' : '#6a4422'); R(W0 - 10, 4, 8, 6, '#6a6a76'); break;
    case 'caldeirao': R(4, 10, W0 - 8, H0 - 10, '#2a2a30'); R(2, 8, W0 - 4, 4, '#3a3a44'); R(5, 9, W0 - 10, 2, '#a87a3a'); R(8, H0 + 1, W0 - 16, 4, '#ff7a20'); break;
    case 'despensa': R(0, 0, W0, H0 + 4, '#6a4a2a'); R(2, 3, 10, 8, '#c8a060'); R(14, 4, 8, 7, '#8a6a3a'); R(24, 3, 6, 8, '#d8d0a0'); break;
    case 'vela': R(6, 8, 4, 8, '#f0e8d0'); R(7, 5, 2, 3, '#ffd060'); break;
    case 'fogao': R(1, 2, W0 - 2, H0 + 2, '#4a4a52'); R(4, 4, 10, 3, '#2a2a30'); R(18, 4, 10, 3, '#2a2a30'); R(10, 0, 8, 4, '#8a8a96'); break;
  }
  if (a === 'fornalha' || a === 'lareira' || a === 'caldeirao') { /* brilho */ }
  return c;
}
const MOVEL9 = {};
function movel9(m) { const k = m.a + m.w + 'x' + m.h + (m.a === 'lareira' ? fase3() : ''); return MOVEL9[k] || (MOVEL9[k] = movelArt9(m.a, m.w, m.h)); }
function chaoInt9(D) {
  const k = 'int9' + D.nm; if (MOVEL9[k]) return MOVEL9[k];
  const c = mk(D.w * 16, D.h * 16), g = c.getContext('2d'), Rc = ramp(D.chao), Rp = ramp(D.parede);
  D.mapa.forEach((row, y) => [...row].forEach((ch, x) => { const X = x * 16, Y = y * 16;
    if (ch === '#') { const fundo = y < 2; g.fillStyle = fundo ? Rp[2] : Rp[1]; g.fillRect(X, Y, 16, 16); g.fillStyle = Rp[3]; if (fundo) { g.fillRect(X, Y + (y === 1 ? 13 : 0), 16, 2); for (let i = 0; i < 16; i += 8) g.fillRect(X + i, Y, 1, 16); if (y === 1 && x % 4 === 2) { g.fillStyle = '#8ab8d8'; g.fillRect(X + 3, Y + 2, 10, 8); g.fillStyle = Rp[3]; g.fillRect(X + 7, Y + 2, 1, 8); g.fillRect(X + 3, Y + 6, 10, 1); } } else { g.fillRect(X, Y, 16, 1); } return; }
    if (ch === 'D') { g.fillStyle = '#3a2410'; g.fillRect(X, Y, 16, 16); g.fillStyle = '#c8a060'; g.fillRect(X + 2, Y + 4, 12, 12); g.fillStyle = '#e8d8a0'; g.fillRect(X + 4, Y + 6, 8, 10); return; }
    g.fillStyle = Rc[2]; g.fillRect(X, Y, 16, 16); g.fillStyle = Rc[1]; g.fillRect(X, Y + 15, 16, 1); if ((x + y) % 2) g.fillRect(X + 8, Y, 1, 15); else g.fillRect(X + 3, Y, 1, 15);
    if (ch === ',') { g.fillStyle = '#8a3a3a'; g.fillRect(X, Y, 16, 16); g.fillStyle = '#a85a4a'; g.fillRect(X + (x % 2 ? 0 : 2), Y + 2, 14, 1); g.fillRect(X, Y + 12, 16, 1); } }));
  return MOVEL9[k] = c;
}
async function interior9(tipo, o) {
  const D = INT9[tipo]; if (!D) return;
  const dono = tipo === 'casa' ? ((typeof MORADORES3 !== 'undefined' ? MORADORES3 : []).filter(Dm => Dm.casa === o.v && (!Dm.cond || Dm.cond()))) : [];
  const nome = tipo === 'casa' ? (dono.length ? 'Casa de ' + dono.map(d => d.nome).join(' e ') : 'Casa vazia') : D.nm;
  const sol = D.mapa.map(r => [...r].map(ch => ch === '#'));
  for (const m of D.M) for (let y = m.y; y < m.y + m.h; y++) for (let x = m.x; x < m.x + m.w; x++) sol[y][x] = true;
  const npcs = (D.quem ? D.quem() : []).map(n => ({ k: n.k, x: n.x * 16 + 8, y: n.y * 16 + 12, dir: [0, 1], anda: false }));
  if (tipo === 'casa' && (fase3() === 'noite' || fase3() === 'madrugada' || fase3() === 'tarde')) dono.slice(0, 2).forEach((d, i) => npcs.push({ k: d.k || ('mor' + i), def: d, x: (6 + i) * 16 + 8, y: 5 * 16 + 12, dir: [0, 1], anda: false }));
  for (const n of npcs) { const tx = Math.floor(n.x / 16), ty = Math.floor((n.y - 4) / 16); if (sol[ty]) sol[ty][tx] = true; }
  const porta = (() => { for (let y = 0; y < D.h; y++) { const x = D.mapa[y].indexOf('D'); if (x >= 0) return [x, y]; } return [1, D.h - 1]; })();
  const P = { x: porta[0] * 16 + 8, y: (porta[1] - 1) * 16 + 12, dir: [0, -1], anda: false, passo: 0 };
  const livre = (px, py) => { for (const [ax, ay] of [[-5, -3], [5, -3], [-5, 0], [5, 0]]) { const tx = Math.floor((px + ax) / 16), ty = Math.floor((py + ay) / 16); if (ty < 0 || tx < 0 || ty >= D.h || tx >= D.w) return false; if (D.mapa[ty][tx] === 'D') continue; if (sol[ty][tx]) return false; } return true; };
  const alvo = () => { const fx = P.x + P.dir[0] * 12, fy = P.y - 4 + P.dir[1] * 12;
    for (const n of npcs) if (Math.abs(n.x - fx) < 14 && Math.abs(n.y - 4 - fy) < 16) return { n };
    for (const m of D.M) if (fx >= m.x * 16 - 4 && fx < (m.x + m.w) * 16 + 4 && fy >= m.y * 16 - 4 && fy < (m.y + m.h) * 16 + 4) return { m };
    return null; };
  let acao = null, sair = false, fim = null, entrando = 18;
  const draw = t => {
    if (!acao && !UI.top()) {
      const dx = (KEYS.right ? 1 : 0) - (KEYS.left ? 1 : 0), dy = (KEYS.down ? 1 : 0) - (KEYS.up ? 1 : 0); P.anda = !!(dx || dy);
      if (P.anda) { P.dir = dx ? [dx, 0] : [0, dy]; P.passo++; const v = G.humano3 ? 1.25 : 1.0; if (livre(P.x + dx * v, P.y)) P.x += dx * v; if (livre(P.x, P.y + dy * v)) P.y += dy * v; }
      if (entrando > 0) entrando--; else if (Math.floor(P.y / 16) >= porta[1] && Math.abs(P.x - (porta[0] * 16 + 8)) < 10) acao = { sair: true };
      if (btnp('a')) { const a = alvo(); if (a) acao = a; }
      if (btnp('b')) acao = { sair: true };
    } else P.anda = false;
    // desenho
    bx.fillStyle = '#0a0810'; bx.fillRect(0, 0, W, H);
    const RW = D.w * 16, RH = D.h * 16, sc = Math.max(1, Math.min(2, Math.floor(Math.min((W - 8) / RW, (H - 40) / RH) * 2) / 2)), ox = Math.round((W - RW * sc) / 2), oy = Math.round(Math.max(18, (H - RH * sc) / 2));
    bx.save(); bx.translate(ox, oy); bx.scale(sc, sc);
    bx.drawImage(chaoInt9(D), 0, 0);
    const L = [];
    for (const m of D.M) L.push({ y: (m.y + m.h) * 16, d: () => { const c = movel9(m); bx.drawImage(c, m.x * 16, m.y * 16 - 4); if (['fornalha', 'lareira', 'caldeirao'].includes(m.a) && (m.a !== 'lareira' || fase3() === 'noite' || fase3() === 'tarde')) luz3(m.x * 16 + m.w * 8, m.y * 16 + m.h * 12, 26, '#ff9a40', 0.25 + 0.05 * Math.sin(t / 6)); } });
    for (const n of npcs) L.push({ y: n.y, d: () => { const c = vmSprNPC(n, t + n.k.length * 9); if (!c) return; bx.fillStyle = 'rgba(0,0,0,0.25)'; bx.beginPath(); bx.ellipse(n.x, n.y, c.width / 3, 2, 0, 0, 7); bx.fill(); bx.drawImage(c, Math.round(n.x - c.width / 2), Math.round(n.y - c.height)); } });
    L.push({ y: P.y, d: () => { const pu = { dir: P.dir, andando: P.anda, st: {}, lado: 'p', humano: G.humano3 }, c0 = G.humano3 ? sprHumano3(P.passo, '', pu) : sprBau3(P.passo, '', pu), c = meia(c0); if (!c) return; const esq = c0 && c0._esq === true, flip = P.dir[0] && (esq ? P.dir[0] > 0 : P.dir[0] < 0);
      bx.fillStyle = 'rgba(0,0,0,0.3)'; bx.beginPath(); bx.ellipse(P.x, P.y, c.width / 3, 2, 0, 0, 7); bx.fill(); bx.save(); bx.translate(Math.round(P.x), Math.round(P.y - c.height + (P.anda && P.passo % 16 < 8 ? -1 : 0))); if (flip) { bx.scale(-1, 1); bx.drawImage(c, -Math.round(c.width / 2), 0); } else bx.drawImage(c, -Math.round(c.width / 2), 0); bx.restore(); } });
    L.sort((a, b) => a.y - b.y); for (const q of L) q.d();
    if (fase3() === 'noite' || fase3() === 'madrugada') { bx.fillStyle = 'rgba(10,10,40,0.25)'; bx.fillRect(0, 0, RW, RH); }
    bx.restore();
    // título e dica
    if (!UI.top()) txtCabe7(nome, 6, 4, W - 12, { col: UIC.line });
    if (!UI.top()) { const a = alvo(); const s = a ? ('{c}A{/}: ' + (a.n ? (a.n.def ? a.n.def.nome : ({ rita: 'Rita', afonso: 'Afonso', otavio: 'Otávio' }[a.n.k] || a.n.k)) : a.m.nome)) : '{c}B{/} ou a porta: sair'; txtCabe7(s, 6, H - 12, W - 12, { col: '#c8d4dc' }); }
  };
  cena3(draw, []); await fadeIn(10);
  for (;;) {
    { let n33 = 0; while (!acao) { if (CENA3.bg === draw && V.scene === 'cena' && V.fade > 0.5 && !V.tw && !UI.top()) { if (++n33 > 60) { n33 = 0; await fadeIn(12); continue; } } else n33 = 0; await wait(1); } }   /* v34: resgate da tela preta só no próprio mapa, depois de 1 s */
    const a = acao;
    if (a.sair) break;
    if (a.n) { const n = a.n; n.dir = [Math.sign(P.x - n.x), 0]; if (!n.dir[0]) n.dir = [0, Math.sign(P.y - n.y) || 1]; await vmFalar(Object.assign(n, { x: n.x, y: n.y }));
      if (n.k === 'rita' && tipo === 'forja') { const r = await escolhaD20('* A Rita limpa a mão no avental.', [{ curto: 'Forjar', txt: '"Me faz uma coisa?"' }, { curto: 'Depois', txt: 'Deixar ela trabalhar.' }], 'n'); if (r.i === 0) await telaForja9(); } }
    else if (a.m && a.m.usar) { const r = await a.m.usar(); if (r === 'saiu') { fim = 'saiu'; break; } }
    else if (a.m) await say('* ' + a.m.nome + '.');
    cena3(draw, []); acao = null;
  }
  sfx('move'); await fadeOut(8);
  return fim;
}
// a vila: entrar nos prédios
{ const _vu9 = vmUsar; vmUsar = async function (o) {
  if (o && ['barracao', 'forja', 'cozinha', 'tenda', 'casa'].includes(o.k)) { const r = await interior9(o.k, o); return r === 'saiu' ? 'saiu' : undefined; }
  return _vu9.apply(this, arguments); }; }
// o aviso da formação: na volta para a vila depois do Tiago
{ const _vd9 = vilaMapa3; vilaMapa3 = async function () { if (FORMA_OK3() && !G.flags.avisoForm9b) { (async () => { await wait(40); while (UI.top() || V.fade > 0.3 || VM.ocup || VM.acao) await wait(5); await avisoFormacao9(); })(); } return _vd9.apply(this, arguments); }; }
try { if (typeof SEDE_SUB3 !== 'undefined' && SEDE_SUB3.formacao) SEDE_SUB3.formacao.run = telaFormacao7; } catch (e) { }
