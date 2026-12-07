window.BOTLOG = [];
defesaAnel = async function (d, v) { const r = Math.random(); const q = r < 0.2 ? 0.12 : r < 0.6 ? 0.5 : 1; if (q === 0.12) AR._contra = d; return Math.max(1, Math.round(v * q)); };
anelAtaque3 = async function () { const r = Math.random(); return r < 0.25 ? 1.25 : r < 0.75 ? 1 : 0.85; };
say = async function () {}; choose = async function () { return 0; };
async function botVez(u) {
  for (let it = 0; it < 5 && u.hp > 0 && AR && !AR.fimFeito; it++) {
    const A = armaDe(u), ini = AR.u.filter(o => o.lado === 'e' && o.hp > 0); if (!ini.length) return;
    if (u.hp < u.mhp * 0.3 && (itens3().frasco || 0) > 0 && u.ap >= 3) { itens3().frasco--; const h = Math.round(u.mhp * 0.45); u.hp = Math.min(u.mhp, u.hp + h); u.ap -= 3; BOTLOG.push('frasco ' + u.id); continue; }
    let alvos = ini.filter(o => podeAtingir3(u, o.x, o.y, A)).sort((a, b) => a.hp - b.hp);
    if (!alvos.length) {
      if (u.ps <= 0) return;
      const D = alcance(u); let best = null, bs = 1e9; const ox = u.x, oy = u.y;
      for (const k in D) { const [x, y] = k.split(',').map(Number); if (unidadeEm(x, y) && !(x === ox && y === oy)) continue; u.x = x; u.y = y; const at = ini.filter(o => podeAtingir3(u, o.x, o.y, A)).length; const dmin = Math.min(...ini.map(o => ad(o, u))); u.x = ox; u.y = oy; const sc = (at ? -50 : 0) + dmin * 3 + D[k].c * 0.2; if (sc < bs) { bs = sc; best = [x, y]; } }
      if (best && (best[0] !== ox || best[1] !== oy)) await andarAte(u, caminho(D, best[0], best[1]), D[best[0] + ',' + best[1]].c);
      alvos = ini.filter(o => podeAtingir3(u, o.x, o.y, A)).sort((a, b) => a.hp - b.hp);
      if (!alvos.length) return;
    }
    if (u.ap < 3) return;
    const t = alvos[0]; u.ap -= 3; await ataque3(u, t.x, t.y);
  }
}
menuVez = async function (u) { try { await botVez(u); } catch (e) { BOTLOG.push('ERR ' + e.message); } if (!AR || AR.fimFeito) return; proximaVez(); };
async function rodaLuta(cfg) {
  for (const m of G.grupo3) { m.hp = m.mhp; m.mp = m.mmp; }
  G.itens3 = { frasco: 3, tinta: 2, pluma: 1 };
  const p = arena3(Object.assign({}, cfg, { inimigos: cfg.inimigos.slice() })); const A = AR;
  const r = await p; const ps = A.u.filter(u => u.lado === 'p' && !u.invocada).map(u => u.id + ':' + Math.round(100 * Math.max(0, u.hp) / u.mhp) + '%');
  const res = { r, rodadas: A.rodada, ps: ps.join(' '), frascos: 3 - (G.itens3.frasco || 0) }; AR = null; return res;
}
