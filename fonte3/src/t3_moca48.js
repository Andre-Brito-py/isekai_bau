// ================= T3 v48: A EVOLUÇÃO DA MOÇA (Catálogo → ARQUIVO, "A Dona da Casa") =================
// Pedido do usuário (na luta da Rainha): "vi que a rainha quer morar dentro do baú... essa seria uma oportunidade para a
// moça de âmbar/catálogo passar por mais uma evolução". Acontece no FUNDO DO BAÚ, antes da fase 3 (Ada, a Remadora):
// Ada diz que vai ser "a dona da casa"; a moça responde que a casa já tem dona, as estantes acendem e o Catálogo evolui.
// Flag G.flags.mocaEvo48 (vai para a HERANÇA: renasci_heranca3.mocaEvo). Quem já tinha passado da fase 3 recebe a cena
// curta na sede (pós-jogo).
// EFEITOS: Âmbar começa em 40 (era 25) · Pressentimento 2x por luta · Avaliar não gasta ação · nova habilidade de Âmbar
// ARQUIVAR (cancela o golpe preparado, derruba o escudo, LENTO 2; em quem tem camada de âmbar, tira uma).
// ARTE: a mesma da T2, retocada no código: o vestido escuro vira âmbar de mel (dourado), as pontas do cabelo clareiam e
// três páginas acesas giram em cima da cabeça (coroa que não encosta). Se o usuário mandar folha nova, troca aqui.

// ---------- arte evoluída ----------
function evoArte48(src, coroa) {
  const w = src.width, h = src.height, pad = coroa ? 6 : 0, c = mk(w, h + pad), x = c.getContext('2d');
  x.drawImage(src, 0, pad);
  const d = x.getImageData(0, 0, w, h + pad), p = d.data;
  for (let i = 0; i < p.length; i += 4) { if (!p[i + 3]) continue; const r = p[i], g = p[i + 1], b = p[i + 2], L = (r + g + b) / 3;
    if (b > g + 4 && b >= r - 14 && r < 110) {   // o vestido escuro (azul-marinho) vira âmbar de mel
      const t = Math.min(1, L / 95); p[i] = Math.round(112 + 140 * t); p[i + 1] = Math.round(48 + 112 * t); p[i + 2] = Math.round(14 + 44 * t);
    } else if (r > 200 && g > 120 && g < 200) { p[i + 1] = Math.min(255, g + 26); p[i + 2] = Math.min(255, b + 30); }   // brilho do cabelo mais claro
  }
  x.putImageData(d, 0, 0);
  return c;
}
// as três páginas (desenhadas por cima, girando)
function paginas48(ctx, cx, cy, rx, ry, t, s = 1) {
  for (let k = 0; k < 3; k++) { const a = t / 40 + k * 2.094, X = Math.round(cx + Math.cos(a) * rx), Y = Math.round(cy + Math.sin(a) * ry), frente = Math.sin(a) > -0.2;
    ctx.globalAlpha = frente ? 1 : 0.75; ctx.fillStyle = '#c87a20'; ctx.fillRect(X - 2 * s, Y - 2 * s, 5 * s, 5 * s);
    ctx.fillStyle = '#fff4c8'; ctx.fillRect(X - 1 * s, Y - 1 * s, 3 * s, 3 * s); ctx.fillStyle = '#e0a040'; ctx.fillRect(X - 1 * s, Y, 2 * s, 1 * s); }
  ctx.globalAlpha = 1;
}
const EVO48 = { c: {} };
{ const _mp = mocaPort; mocaPort = function (i) {
  const base = _mp.apply(this, arguments); if (!G.flags || !G.flags.mocaEvo48) return base;
  const k = 'p' + i; if (!EVO48.c[k]) EVO48.c[k] = evoArte48(base, false);
  // o retrato é redesenhado a cada quadro com as páginas girando por cima
  const R = EVO48.r || (EVO48.r = mk(base.width, base.height)), x = R.getContext('2d'); x.clearRect(0, 0, R.width, R.height); x.drawImage(EVO48.c[k], 0, 0);
  paginas48(x, Math.round(R.width / 2), 7, 15, 3, FRAME); return R; }; }
{ const _ms = mocaSp; mocaSp = function (k) {
  const base = _ms.apply(this, arguments); if (!G.flags || !G.flags.mocaEvo48 || k === 'espia') return base;
  if (!EVO48.c['s' + k]) EVO48.c['s' + k] = evoArte48(base, true);
  const E = EVO48.c['s' + k], R = EVO48['r' + k] || (EVO48['r' + k] = mk(E.width, E.height)), x = R.getContext('2d'); x.clearRect(0, 0, R.width, R.height); x.drawImage(E, 0, 0);
  paginas48(x, Math.round(R.width / 2), 5, Math.max(8, Math.round(R.width / 3)), 2, FRAME); return R; }; }

// ---------- a cena (antes da fase 3, no fundo do baú) ----------
async function evoMoca48(curta) {
  const F = G.flags;
  if (!curta) {
    await say('* A moça não responde logo. Ela olha para as estantes. Para cada globo de âmbar, um por um, como quem confere uma lista de compras.');
    await say('Dona da casa. — Você não sabe o que é isso. Eu sei. Eu tiro o pó dessas estantes desde a masmorra. Eu sei onde está cada pastel. Eu sei qual lembrança range quando abre.', 'sis');
    await say('* E as estantes respondem. Os globos acendem de baixo para cima, como janelas de cidade à noite. As páginas soltas do Catálogo saem voando das prateleiras, vêm até ela, e se costuram no vestido, uma por uma.');
  } else {
    await say('* O fundo do baú. As estantes. Ada não está mais aqui, mas a casa ainda lembra do susto: os globos de âmbar continuam acesos, de baixo até em cima.');
    await say('Desde aquela noite eu não consigo apagar elas. — Acho que a casa decidiu uma coisa sem me perguntar. Igual a você.', 'sis');
    await say('* As páginas soltas do Catálogo saem voando das prateleiras, vêm até ela, e se costuram no vestido, uma por uma.');
  }
  await sis19('Aviso', 'Condições cumpridas: conduzir o corpo do hospedeiro; defender a casa por dentro; ser chamada pelo próprio nome.');
  await sis19('Aviso', 'Iniciando a evolução da Habilidade Única "Catálogo"...');
  sfx('rune'); F.mocaEvo48 = true;
  await say('* A luz dela muda de cor. Do âmbar de vela para o âmbar de mel no sol. O vestido escuro fica dourado. Três páginas acesas sobem e ficam girando em cima da cabeça dela, devagar, como uma coroa que não encosta.');
  await sis19('Registro', 'Evolução concluída. O "Catálogo" agora é o ARQUIVO. Título adquirido: A DONA DA CASA.');
  await sis19('Registro', 'Âmbar começa em 40. Pressentimento: 2 vezes por luta. Avaliar não gasta ação. E com o Âmbar cheio: ARQUIVAR. O golpe preparado de um inimigo vai para uma estante e nunca acontece.');
  await say('Pronto. — Catálogo é coisa de loja. Eu sou um ARQUIVO. Arquivo tem chave, tem ordem, tem dona.', 'sis');
  await say('E eu fiquei bonita sem ele estar olhando. Hmpf. Isso não é justo.', 'sis');
  if (!curta) {
    await say('Nada disso é justo.', 'ada10');
    await say('Aqui dentro nada é justo. É guardado. — É diferente. Você vai aprender.', 'sis');
  } else await say('[Registro: o baú pode me elogiar quando quiser. De preferência agora.]', 'sis');
  // a herança já gravada também leva a evolução
  try { const H = JSON.parse(localStorage.getItem('renasci_heranca3') || 'null'); if (H) { H.mocaEvo = true; localStorage.setItem('renasci_heranca3', JSON.stringify(H)); } } catch (e) { }
  salvar3();
}

// ---------- ARQUIVAR ----------
async function arquivar48(u) {
  const c = await escolherCasa(u, (x, y) => { const o = unidadeEm(x, y); return o && o.lado === 'e' && o.hp > 0; }, '#ffd890');
  if (!c) return menuAmbar3(u);
  const o = unidadeEm(c.x, c.y); AR.ambar = 0; sfx('rune');
  const tinha = !!o.prep; o.prep = null; AR.avisos = (AR.avisos || []).filter(a => a.e !== o);
  o.esc = 0; o.st.revelado = Math.max(o.st.revelado || 0, 99); aplicarEst3(o, 'lento', 2, 100, true);
  AR.fx.push({ k: 'sigilo', x: cxu(o), y: cyu(o) - 14, c: '#ffd890', t: 0 }); poeira3(cxu(o), cyu(o) - 16, 22, '#ffd890', { v: 1.4 });
  num(o, 'ARQUIVADO', '#ffd890');
  if (o.id === 'adaC10' && AR.amb10 > 0) { AR.amb10--; num(o, 'ÂMBAR -1', '#ffd890'); }
  falaMoca6(tinha ? 'Arquivado. Estante sete, prateleira de baixo. Esse golpe não acontece mais.' : 'Arquivado. Sem escudo e devagar. Agora bate.', 'arq48', 0);
  await wait(24);
}

// ---------- quem já passou da fase 3: a cena curta na sede ----------
{ const _sd48 = sede3; sede3 = async function () {
  const F = G.flags;
  try { if (!F.mocaEvo48 && (F.c10Fim || (F.c10F || 0) >= 3) && typeof bgFundo10 === 'function') {
    await fadeOut(10); cena3(t => bgFundo10(t, true), so7([atorEu(96, 184), atMoca10(140, 186)])); await fadeIn(16);
    await evoMoca48(true); await fadeOut(12);
  } } catch (e) { console.error(e); }
  return _sd48.apply(this, arguments); }; }
