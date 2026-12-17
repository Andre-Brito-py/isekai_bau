// ================= TEMPORADA 4 — O ÚLTIMO SOPRO: BASE =================
// Bíblia da T4: head4.html (comentário no topo) + o planejamento (doc "Renasci como Baú 4 — planejamento").
// A T4 roda no MESMO motor da T3 (todos os arquivos da T3 entram no build), com SAVE PRÓPRIO (o build troca a chave
// SAVE3 para 'renasci_t4_v1'). A herança é o SAVE INTEIRO da T3 ('renasci_t3_v1'), lido do mesmo aparelho/site: nomes,
// criaturas, Guardados, a nação, as escolhas. Sem save da T3: o resumo de escolhas (nação, Ada, lembranças, Tiago, Caixa).
// UM ANO DEPOIS da T3. Nível mínimo 100 (um ano de treino; quem vem sem save começa no 100).
const VERSAO4 = 'v2';
const SAVE_T3_4 = 'renasci_t3_v1';
const temSaveT3_4 = () => { try { return !!localStorage.getItem(SAVE_T3_4); } catch (e) { return false; } };
function lerSaveT3_4() { try { const s = localStorage.getItem(SAVE_T3_4); return s ? JSON.parse(s) : null; } catch (e) { return null; } }
function lerHer3_4() { try { const s = localStorage.getItem('renasci_heranca3'); return s ? JSON.parse(s) : null; } catch (e) { return null; } }
const F4 = () => G.flags || (G.flags = {});

// ---------- subir de nível (a mesma conta da vitória da T3) ----------
function nivelMin4(m, lv) { while ((m.lv || 1) < lv) { m.lv = (m.lv || 1) + 1; m.mhp = Math.round(m.mhp * 1.04 + 4); m.mmp = Math.round((m.mmp || 0) * 1.03 + 2); m.atkF += 2; m.atkM += 2; m.defF += 1; m.defM += 1; } m.hp = m.mhp; m.mp = m.mmp; m.xp3 = 0; }

// ---------- o estado de quem termina a T3 sem save (o mesmo que os testes da T3 usam) ----------
function estadoPadraoT3_4() {
  aplicarHer2(HER2_PADRAO);
  G.flags = { c1Fim3: 1, t3: 1, tutTensao3: 1, tutNoite3: 1, tutQuebra3: 1, tutPrep3: 1, d20Primeiro3: 1, tutEngolir3: 1, c2Fim3: 1, c3Fim3: 1, c4Fim3: 1, c5Fim3: 1, c5Amp3: 1, c6Init: 1, c6Santa: 1, c6Martelo: 1, c6Vidro: 1,
    c7Aviso17: 1, avisoDom3: 1, coreto19: 1, lore19: 1, nomeAmp3: 'Horácio', c6Fim: 1, c7Fim: 1, c8Fim: 1, c9Fim: 1, c10Fim: true, cidade8: true, faseVila3: 3, oficina6: true, casaBau6: true, onibus5: true,
    ruas31: true, com9Intro: true, lampioes5: true, bancada5: true, c5Batizar3: true, tutCidade12: true, olhado14: 1, c10Lampioes: true, sinoFim11: true, dragFase18: 4, mocaEvo48: true, tampa29: true, nomeTampa29: 'Tampinha' };
  try { nasceFilhote3('Gaia'); } catch (e) { }
  try { entraTiago3(); } catch (e) { }
  try { const V = vila3(); V.pred = V.pred || {}; for (const k of ['fogueira', 'palicada', 'torre', 'forja', 'ninho', 'relogio', 'horta', 'coreto', 'viveiro']) V.pred[k] = 1; V.nome = 'Tampa'; } catch (e) { }
  G.cobres3 = 2400;
}

// ---------- começar a T4 ----------
async function comecarT4_4() {
  const S = lerSaveT3_4();
  if (S && S.flags && S.flags.c10Fim) {
    Object.assign(G, JSON.parse(JSON.stringify(S)));
    G.flags.herdouSave4 = true;
  } else {
    estadoPadraoT3_4();
    const H = lerHer3_4(); if (H) { G.name = H.nome || G.name; G.nomeMoca = H.nomeMoca || G.nomeMoca; try { vila3().nome = H.nacao || vila3().nome; } catch (e) { }
      Object.assign(G.flags, { c10Band: H.bandeira, c10Ada: H.ada, c10Escada: H.escada, c10Lembr: H.lembr, c10Tiago: H.tiago, c10Jorge: H.jorge, c10Quarto: H.quarto, c10Caixa: H.caixa, mocaEvo48: H.mocaEvo !== false }); }
    else await resumoEscolhas4();
  }
  const F = F4();
  // o que a T3 deixou "em andamento" não continua (um ano depois)
  for (const k of ['missao35', 'rota35']) delete F[k];
  F.t4 = 1; F.c4s = 0; F.ada4 = F.c10Ada === 'guardar';
  F.pol4 = F.pol4 || { tes: 55, ord: 60, pil: F.ada4 ? 40 : 50, fama: 65 };
  if (F.caixa45 == null && F.c10Caixa) F.caixa45 = true;
  if (F.c10Tiago === 'foi') G.grupo3 = G.grupo3.filter(m => m.id !== 'tiago');
  for (const m of G.grupo3) nivelMin4(m, 100);
  G.hora3 = (Math.floor((G.hora3 || 0) / 1440) + 365) * 1440 + 3 * 60 + 40;   // um ano depois, 3h40 da madrugada
  G.cap4 = 1; salvar3();
}
// sem save da T3 neste aparelho: as escolhas que a T4 usa
async function resumoEscolhas4() {
  V.scene = 'title';
  await say('* Sem um save da Temporada 3 neste aparelho. Algumas perguntas sobre o que aconteceu lá, e a T4 continua daí.');
  let nm = ''; for (let i = 0; i < 2 && !nm; i++) nm = ((await textInput('O nome da nação', 'Tampa', 16, 'Como se chama a nação do baú? (até 16 letras)')) || '').trim(); try { vila3().nome = nm || 'Tampa'; } catch (e) { }
  const b = await choose('* A bandeira da nação.', ['A tampa dourada', 'A cortina (metade cada um)', 'A lanterna apagada', 'O 31'], 'n'); G.flags.c10Band = ['tampa', 'cortina', 'apagada', 'onibus'][Math.max(0, b)];
  const a = await choose('* Ada, a Rainha da Lanterna, no fim.', ['Guardada dentro do baú', 'Virou areia (devolveu as horas)', 'Foi atrás do Tomé na neblina'], 'n'); G.flags.c10Ada = ['guardar', 'horas', 'nevoa'][Math.max(0, a)]; if (a === 2) G.flags.c10Quarto = true;
  const l = await choose('* As lembranças da Terra.', ['Voltaram (ele lembra o nome)', 'Ficaram com ela'], 'n'); G.flags.c10Lembr = l === 1 ? 'com ela' : 'voltaram';
  const t = await choose('* O Tiago.', ['Ficou (carroça 32)', 'Foi pela Porta (cobrador)'], 'n'); G.flags.c10Tiago = t === 1 ? 'foi' : 'ficou';
  const c = await choose('* A Caixa de Música.', ['Guardada no baú', 'Não foi guardada'], 'n'); G.flags.c10Caixa = c !== 1; if (c !== 1) { G.flags.caixa45 = true; G.flags.nomeCaixa45 = 'Cantiga'; }
  const n1 = ((await textInput('O mordomo', 'Horácio', 14, 'O nome do mordomo da Ampulheta.')) || '').trim(); if (n1) G.flags.nomeAmp3 = n1;
  const n2 = ((await textInput('A Tampinha', 'Tampinha', 14, 'O nome da porta-joias.')) || '').trim(); if (n2) G.flags.nomeTampa29 = n2;
}

// ---------- título ----------
function drawTitle4() {
  const t = TIT3.t, cx = W / 2;
  const g = bx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#05060f'); g.addColorStop(0.6, '#141a34'); g.addColorStop(1, '#1e1a2a'); bx.fillStyle = g; bx.fillRect(0, 0, W, H);
  for (let i = 0; i < 90 + W / 4; i++) { const x = hash(i, 1, 7) % W, y = hash(i, 2, 7) % 150, tw = (Math.sin(t / 22 + i) + 1) / 2; bx.fillStyle = i % 9 ? `rgba(200,210,255,${0.2 + tw * 0.5})` : `rgba(255,220,150,${0.4 + tw * 0.5})`; bx.fillRect(x, y, 1, 1); }
  // o céu PARADO: um rastro de ar que não se mexe (a silhueta de um dragão feito de ar)
  bx.globalAlpha = 0.10 + Math.sin(t / 60) * 0.03; bx.strokeStyle = '#c8d8ff'; bx.lineWidth = 2; bx.beginPath();
  for (let i = 0; i <= 40; i++) { const u = i / 40, x = W * 0.12 + u * W * 0.76, y = 64 + Math.sin(u * 6.2) * 16 - u * 10; i ? bx.lineTo(x, y) : bx.moveTo(x, y); } bx.stroke();
  bx.beginPath(); bx.moveTo(W * 0.62, 50); bx.lineTo(W * 0.72, 22); bx.lineTo(W * 0.76, 52); bx.moveTo(W * 0.5, 56); bx.lineTo(W * 0.56, 30); bx.lineTo(W * 0.6, 58); bx.stroke(); bx.lineWidth = 1; bx.globalAlpha = 1;
  // a cidade do baú: telhados, a torre, os postes de pedra-luz (luz branca-azulada que não treme)
  bx.fillStyle = '#0e0c18'; for (let x = 0; x < W; x++) { const h = 30 + Math.sin(x / 41) * 10 + Math.sin(x / 11) * 3; bx.fillRect(x, 170 - h, 1, h + 80); }
  for (let i = 0; i < W / 22; i++) { const x = i * 22 + (hash(i, 3, 3) % 8), h = 18 + hash(i, 4, 3) % 22, y = 188 - h; bx.fillStyle = '#16122a'; bx.fillRect(x, y, 18, h + 60); bx.fillStyle = '#211a34'; bx.beginPath(); bx.moveTo(x - 2, y + 1); bx.lineTo(x + 9, y - 7); bx.lineTo(x + 20, y + 1); bx.fill();
    if (hash(i, 5, 3) % 3) { bx.fillStyle = '#ffd070'; bx.fillRect(x + 5, y + 7, 3, 3); } if (hash(i, 6, 3) % 2) { bx.fillStyle = '#ffc860'; bx.fillRect(x + 11, y + 13, 3, 3); } }
  for (let i = 0; i < 9; i++) { const x = 10 + i * (W - 20) / 8; bx.fillStyle = '#2a2a3a'; bx.fillRect(x, 190, 2, 22); bx.fillStyle = '#e8f4ff'; bx.fillRect(x - 1, 187, 4, 3); luz3(x + 1, 189, 16, '#bfe0ff', 0.4); }
  // um trem passando bem longe, com as janelas acesas (a festa)
  const tx = ((t * 0.6) % (W + 240)) - 120; for (let i = 0; i < 5; i++) { const vx = tx + i * 24; bx.fillStyle = '#2a1e1a'; bx.fillRect(vx, 160, 22, 7); for (let j = 0; j < 3; j++) { bx.fillStyle = ['#ffd860', '#ff8a60', '#60d0ff'][(i + j) % 3]; bx.fillRect(vx + 3 + j * 6, 161, 3, 3); } }
  bx.fillStyle = '#1a1424'; bx.fillRect(0, 168, W, 2);
  const c = sprBau3(t, '') || (IMG.chest[G.species] || IMG.chest.arca).front, bob = Math.round(Math.sin(t / 30));
  luz3(cx - 52, 210, 34, '#ffd890', 0.3); bx.drawImage(c, Math.round(cx - 52 - c.width / 2), 214 - c.height + bob);
  txt('RENASCI COMO BAÚ', cx, 34, { align: 'center', col: '#ffe8b0', sz: 1.5, shadow: true });
  txt('TEMPORADA 4', cx, 58, { align: 'center', col: '#a8c8ff', shadow: true });
  txt('O Último Sopro', cx, 74, { align: 'center', col: '#ffd890', shadow: true });
  if (!UI.top() && Math.floor(t / 30) % 2) txt('aperte A', cx, 226, { align: 'center', col: '#8fe3d8' });
  txt(VERSAO4, W - 6, H - 12, { align: 'right', col: '#6a6a8a' });
  vinheta3(0.45);
}
drawTitle3 = drawTitle4;
async function titleFlow4() {
  V.scene = 'title'; playMusic && TRACKS.titulo3 && playMusic('titulo3');
  while (!btnp('a')) await wait(1);
  for (;;) {
    const tem = temSave3(), t3 = temSaveT3_4();
    const ops = [{ label: tem ? 'Continuar' : 'Começar', d: tem ? 'Volta de onde parou.' : (t3 ? 'Começa a T4 com o seu save da T3 (nomes, criaturas, escolhas).' : 'Começa a T4. Sem save da T3 aqui: algumas perguntas antes.') },
      { label: 'Começar de novo', d: 'Lê a herança da T3 de novo e começa do início.' }];
    if (location.hostname === 'andre-brito-py.github.io' || location.hostname === 'localhost') ops.push({ label: 'Outras temporadas', d: 'Volta para a T1, a T2 ou a T3, no mesmo app.' });
    const i = await list({ x: 54, y: 100, w: 132, title: t3 ? 'Save da T3 encontrado' : 'Sem save da T3 aqui', items: ops, desc: n => ops[n] && ops[n].d, descY: 196 });
    if (i === 0 && tem) { carregar3(); return continuar4(); }
    if (i === 1 && tem) { const q = await choose('* Começar de novo apaga o seu progresso na T4. Tem certeza?', ['Não', 'Sim, começar de novo'], 'n'); if (q !== 1) continue; }
    if (i === 0 || i === 1) { await comecarT4_4(); return capitulo1_4(); }
    if (i === 2) { const q = await choose('* Ir para qual temporada?', ['Temporada 1', 'Temporada 2', 'Temporada 3'], 'n'); if (q < 0) continue; await fadeOut(24); playMusic(null); location.href = ['../', '../t2/', '../t3/'][q]; return; }
  }
}
async function continuar4() {
  if (!G.flags || !G.flags.t4) { await comecarT4_4(); return capitulo1_4(); }
  return capitulo1_4(true);
}
async function boot4() {
  V.wide = true;
  buildFont(); buildIcons(); resize(); setupTouch();
  await loadHeranca();
  await carregarIA3();
  aplicarHer2(lerHer2Local() || HER2_PADRAO);
  requestAnimationFrame(frame);
  titleFlow4();
}

// ---------- a Ada guardada (só se foi a escolha do jogador na T3) ----------
// Ela NÃO deu poder ao baú: dentro do baú nada é digerido, e o âmbar dela (900 anos de gente) rachou na fase 3 e caiu em
// cacos. Ela é a Ada de 19 anos, a remadora, dormindo na estante mais baixa do Arquivo, cuidada pela moça (que é a metade
// dela). O que muda: (1) os CACOS DE ÂMBAR dela ficaram no Arquivo: a barra de Âmbar da moça começa em 50; (2) o mundo
// ACHA que o baú comeu um Pilar: a Confiança dos Pilares começa mais baixa, Corvalha usa isso ("o baú que come reis"), os
// Fiéis da Sereníssima rezam no Mercado das Lanternas e a Regência de Auren cobra uma prova de que ela vive; (3) ela
// acorda às vezes, de madrugada, e conversa com a moça (cenas na Casa).
// QUEM MANDA EM AUREN: ninguém senta na cadeira da Lanterna. A cidade é governada pela REGÊNCIA do Chanceler Ilídio Vaz
// (o mesmo que "falava pela Lanterna" na T3), que não é Pilar e quer a cadeira para si.
const ada4 = () => !!(G.flags && G.flags.ada4);
{ const _a4 = arena3; arena3 = function (cfg) { const p = _a4.apply(this, arguments); if (AR && G.flags && G.flags.t4 && typeof mocaT3 === 'function' && mocaT3()) AR.ambar = Math.max(AR.ambar || 0, ada4() ? 50 : (G.flags.mocaEvo48 ? 40 : 25)); return p; }; }

// ---------- política: as quatro medidas ----------
const POL4 = { tes: 'Tesouro', ord: 'Ordem', pil: 'Confiança dos Pilares', fama: 'Fama' };
function pol4(k, n) { const P = F4().pol4 || (F4().pol4 = { tes: 55, ord: 60, pil: 50, fama: 65 }); if (n) { P[k] = clamp((P[k] || 50) + n, 0, 100); } return P[k]; }
function polTxt4(ch) { return Object.entries(ch).filter(([, v]) => v).map(([k, v]) => POL4[k] + (v > 0 ? ' +' : ' ') + v).join(', '); }
function aplicaPol4(ch) { for (const [k, v] of Object.entries(ch)) pol4(k, v); }
async function painelReino4() {
  const P = F4().pol4, barra = v => '#'.repeat(Math.round(v / 10)) + '-'.repeat(10 - Math.round(v / 10));
  const L = [nomeVila3() + ' · um ano depois', ''];
  for (const k of ['tes', 'ord', 'pil', 'fama']) L.push(POL4[k].padEnd(22, ' ') + barra(P[k]) + ' ' + P[k]);
  L.push('', 'Prendidos devolvidos: ' + (F4().salvos4 || 0) + '   perdidos: ' + (F4().perdidos4 || 0));
  if (ada4()) L.push('Hóspede no Arquivo: Ada (dormindo)');
  L.push('Auren: Regência do Chanceler Ilídio Vaz');
  await panel(L, { title: 'O Reino', x: -OXW() + Math.max(6, (W - 300) / 2), y: 40, w: Math.min(W - 12, 300) });
}
