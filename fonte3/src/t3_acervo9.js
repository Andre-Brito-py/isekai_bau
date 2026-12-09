// ================= O ACERVO: a evolução do TESOURO DO BAÚ (pedido do usuário: "evoluções para a habilidade de Tesouro...
// juntar mais tesouros dentro do baú, quanto mais fortes e raros os itens, mais forte a arma; também disparar itens";
// "o momento de evolução seria quando ele se transformar no Tesouro do Dragão"). Arte e nomes originais.
// - ACERVO = tudo o que o baú guarda: cada equipamento do grupo (no corpo ou na mochila) vale pela força dele (atributos +
//   efeitos), e cada TROFÉU (mini-chefe e chefe +8) soma. Níveis: Bolso, Arca, Câmara, Salão, Tesouraria,
//   Tributo de Mil Reinos.
// - Quando vira a ARCA DO TESOURO DO DRAGÃO, o Tesouro EVOLUI (para sempre, em qualquer forma):
//   . ARMA DO ACERVO: o dado da raridade ganha +1 por nível do Acervo e a arma sai "fundida" com outros tesouros: +7% de
//     força por nível. (Na Arca do Dragão o +3 de antes continua.)
//   . PORTAIS DO ACERVO (técnica nova, 5 AÇ, 50 de Tensão, recarga 3): abre de 3 a 9 portais dourados atrás do baú (3 +
//     nível do Acervo, +2 na Arca do Dragão) e cada um DISPARA um tesouro (faca, lança, machado, espada, cetro, moeda) no
//     inimigo mais perto que ele enxergar. Quanto mais raro o tesouro, mais forte o tiro.
const NIVEL_ACERVO9 = [0, 120, 200, 290, 400, 530], NOME_ACERVO9 = ['Bolso', 'Arca', 'Câmara', 'Salão', 'Tesouraria', 'Tributo de Mil Reinos'];
function valorItem9(it) { if (!it) return 0; let v = 0; for (const [k, n] of Object.entries(it.mod || {})) v += Math.abs(n) / (k === 'mhp' || k === 'mmp' ? 10 : 1); return Math.round(v + 4 * (it.fx || []).length); }
function pontosAcervo9() { let p = 0; try { const E = eq3(); for (const [k, n] of Object.entries(E.inv || {})) p += valorItem9(EQ3[k]) * n; } catch (e) { } return p + (G.flags.trofeus9 || 0); }
function nivelAcervo9() { const p = pontosAcervo9(); let n = 0; NIVEL_ACERVO9.forEach((v, i) => { if (p >= v) n = i; }); return n; }
const acervoEvo9 = () => !!(G.flags && G.flags.formaDragao6);
function textoAcervo9() { const n = nivelAcervo9(), p = pontosAcervo9(), prox = NIVEL_ACERVO9[n + 1]; return 'ACERVO: ' + NOME_ACERVO9[n] + ' (nível ' + n + ', ' + p + (prox ? '/' + prox : '') + ' pontos).'; }
// chamados de dentro do Tesouro (t3_hud6.js)
function acervoDado9() { return acervoEvo9() ? nivelAcervo9() : 0; }
function acervoArma9(u, A) { if (!acervoEvo9()) return; const n = nivelAcervo9(); A.pow = +(A.pow * (1 + 0.07 * n)).toFixed(2); A.nm = A.nm + (n ? ' do Acervo' : ''); A.d = A.d + (n ? ' Fundida com ' + (n * 2 + 1) + ' tesouros do ' + NOME_ACERVO9[n] + ': +' + n * 7 + '%.' : ''); }
// o nome e a descrição do Tesouro mudam depois da evolução
{ const T = TEC3.tesouro6, d0 = T.d; Object.defineProperty(T, 'nm', { get: () => acervoEvo9() ? 'Arma do Acervo' : 'Tesouro do Baú', configurable: true });
  Object.defineProperty(T, 'd', { get: () => acervoEvo9() ? 'EVOLUÍDA na Arca do Dragão. Tira do Acervo uma arma fundida com outros tesouros: o dado da raridade ganha +' + nivelAcervo9() + ' e a arma +' + nivelAcervo9() * 7 + '% de força. 2 rodadas (3 na forma humana, +35%). ' + textoAcervo9() : d0 + ' (Evolui quando o baú virar a Arca do Tesouro do Dragão.)', configurable: true }); }

// ---------- os troféus ----------
{ const _v9 = vitoria3; vitoria3 = function (A) { try { const ch = (A || AR) && (A || AR).u ? (A || AR).u.filter(o => o.lado === 'e' && (o.mhp >= 1500 || o.chefe || o.mini7)).length : 0; if (ch) G.flags.trofeus9 = (G.flags.trofeus9 || 0) + ch * 8; } catch (e) { } return _v9.apply(this, arguments); }; }

// ---------- PORTAIS DO ACERVO ----------
const PROJ9 = [{ ic: 'faca', cor: '#c8c8c8', pow: 0.28 }, { ic: 'lanca', cor: '#6ae08a', pow: 0.33 }, { ic: 'machado', cor: '#6ab8ff', pow: 0.38 }, { ic: 'espada', cor: '#c870ff', pow: 0.45 }, { ic: 'cetro', cor: '#ffc030', pow: 0.54 }];
function moeda9(x, y, f) { const w = Math.max(1, Math.round(3 * Math.abs(Math.cos(f / 3)))); bx.fillStyle = '#8a5a10'; bx.fillRect(x - w, y - 3, w * 2, 6); bx.fillStyle = '#ffd860'; bx.fillRect(x - w + 1, y - 2, Math.max(1, w * 2 - 2), 4); }
TEC3.portais9 = { quem: 'bau', humanoTb: true, nm: 'Portais do Acervo', ac: 5, pm: 0, t: 50, rec: 3, alvo: 'si',
  get d() { const n = nivelAcervo9(); return 'Abre ' + (3 + n) + ' portais dourados atrás de você (+2 na Arca do Dragão) e cada um DISPARA um tesouro do Acervo nos inimigos mais perto (vem do alto: árvore e pedra não atrapalham). Quanto mais raro o tesouro, mais forte o tiro; o dado decide a raridade de cada um. ' + textoAcervo9(); },
  run: async (u) => {
    const n = nivelAcervo9(), N = 3 + n + (forma6() === 'dragao' ? 2 : 0), X0 = cxu(u), Y0 = cyu(u) - 16, face = u.face || (u.dir && u.dir[0]) || 1;
    falaArena(G.name + ' abre o Acervo: ' + N + ' portais.'); if (typeof sfx7 === 'function') sfx7('circulo'); shake(3);
    // os portais em leque, atrás e acima
    const P = []; for (let i = 0; i < N; i++) { const a = Math.PI * (0.15 + 0.7 * (N === 1 ? 0.5 : i / (N - 1))); P.push({ x: X0 - face * Math.cos(a) * 26 * 0 + Math.cos(Math.PI - a) * 30 * -face * -1, y: Y0 - Math.sin(a) * 22 - 4 }); }
    P.forEach((p, i) => { p.x = X0 + (i - (N - 1) / 2) * Math.min(17, 120 / N) - face * 6; p.y = Math.max(40, Y0 - 16 - Math.round(Math.sin((i + 0.5) / N * Math.PI) * 12)); });
    const fxP = { max: 999, fim: false, d: f => { const k = Math.min(1, f.t / 14); for (const [i, p] of P.entries()) { if (p.off) continue; const r = 8 * k; circuloMagico7(p.x, p.y, r, '#ffd860', '#8a5a10', f.t + i * 7, 0.95, 0.9, true); bx.fillStyle = '#1a0e04'; bx.globalAlpha = 0.8 * k; bx.fillRect(Math.round(p.x - r * 0.45), Math.round(p.y - r * 0.45), Math.round(r * 0.9), Math.round(r * 0.9)); bx.globalAlpha = 1; if (f.t % 6 === i % 6) P7({ x: p.x, y: p.y, vx: (Math.random() - 0.5) * 0.6, vy: -0.4, life: 18, s: 1, c: '#ffe890', glow: true }); } if (fxP.fim) f.t = f.max; } };
    fx7(fxP); await wait(16);
    let bateu = 0;
    for (let i = 0; i < N; i++) {
      const p = P[i], vivos = AR.u.filter(o => o.lado !== u.lado && o.hp > 0); if (!vivos.length) break;
      const alvos = vivos.slice().sort((a, b) => ad(a, u) - ad(b, u)), o = alvos[i % Math.max(1, Math.min(alvos.length, 3))] || alvos[0]; if (!o) break;
      const dd = Math.min(20, 1 + Math.floor(Math.random() * 20) + n), r = dd >= 20 ? 4 : dd >= 17 ? 3 : dd >= 13 ? 2 : dd >= 8 ? 1 : 0, moeda = Math.random() < 0.25 && r < 2, J = PROJ9[r];
      const tx = cxu(o), ty = cyu(o) - 10, ang = Math.atan2(ty - p.y, tx - p.x), dur = 14;
      if (typeof sfx7 === 'function') sfx7('disparo');
      await new Promise(res => { fx7({ max: dur, d: f => { const k = f.t / dur, x = p.x + (tx - p.x) * k, y = p.y + (ty - p.y) * k;
        for (let q = 1; q < 4; q++) P7({ x: x - Math.cos(ang) * q * 3, y: y - Math.sin(ang) * q * 3, life: 6, s: 1, c: J.cor, glow: true });
        if (moeda) moeda9(Math.round(x), Math.round(y), f.t); else { bx.save(); bx.translate(Math.round(x), Math.round(y)); bx.rotate(ang + Math.PI / 2); iconeArma6(0, 0, Object.assign({ cor: J.cor }, J)); bx.restore(); }
        if (f.t >= dur - 1) res(); } }); });
      p.off = true; for (let q = 0; q < 8; q++) P7({ x: tx, y: ty, vx: Math.cos(q) * 1.2, vy: Math.sin(q) * 1.2 - 0.5, life: 14, s: 2, c: q % 2 ? J.cor : '#ffffff', glow: true });
      await golpe(u, o, (moeda ? 0.22 : J.pow) * (1 + 0.06 * n) * (forma6() === 'dragao' ? 1.1 : 1), false, true); bateu++;
      if (r >= 3) shake(3);
      await wait(4);
    }
    fxP.fim = true; if (!bateu) falaArena('Nenhum inimigo à vista: os portais se fecham.');
  } };
// a técnica nova só depois da evolução
{ const _tq9 = tecsDe3; tecsDe3 = function (u) { let L = _tq9.apply(this, arguments); if (!u || u.id !== 'bau' || u.invocada) return L.filter(k => k !== 'portais9'); L = L.filter(k => k !== 'portais9'); if (acervoEvo9()) { const i = L.indexOf('tesouro6'); L.splice(i >= 0 ? i + 1 : 1, 0, 'portais9'); } return L; }; }

// ---------- o aviso da evolução (uma vez, depois da cena da Arca do Dragão) ----------
{ const _ed9 = evoluirDragao6; evoluirDragao6 = async function () { const r = await _ed9.apply(this, arguments);
  if (acervoEvo9() && !G.flags.acervoAviso9) { G.flags.acervoAviso9 = true; await say('[E tem mais. O que você tirava do fundo eram tralhas boas. Agora o fundo tem CHÃO de ouro. O Tesouro do Baú virou ARMA DO ACERVO, e o Acervo abre PORTAIS: cada coisa que você guarda vira um tiro. Quanto mais coisa boa você guardar, mais forte. ' + textoAcervo9() + ']', 'sis'); salvar3(); }
  return r; }; }
