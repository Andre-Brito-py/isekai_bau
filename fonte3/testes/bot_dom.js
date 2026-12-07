// robô DOMADOR: o baú solta criaturas, usa sincronia; as criaturas usam os golpes próprios
async function usaTecBot(u, k) {
  const T = TEC3[k]; if (!T || (u.rec && u.rec[k] > 0) || u.ap < T.ac || (u.mp || 0) < (T.pm || 0) || (T.t && (AR.tensao || 0) < T.t)) return false;
  let alvo = null;
  if (T.alvo === 'si') alvo = u;
  else { const cand = []; for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (podeTec3(u, T, x, y)) cand.push([x, y]); if (!cand.length) return false;
    const pont = ([x, y]) => { const o = unidadeEm(x, y); if (T.alvo === 'ali') return o ? o.hp / o.mhp : 1; if (T.alvo === 'ini') return o ? o.hp : 1e9; return -T.area(u, x, y).filter(([a, b]) => { const q = unidadeEm(a, b); return q && q.lado === 'e'; }).length; };
    cand.sort((a, b) => pont(a) - pont(b)); alvo = cand[0]; if (T.alvo === 'ali' && pont(alvo) > 0.6 && !['s_ordem', 's_instigar', 'c_adiantar', 'c_asas', 'c_despertador'].includes(k)) return false; }
  u.ap -= T.ac; u.mp -= T.pm || 0; if (T.rec) (u.rec = u.rec || {})[k] = T.rec + 1; if (T.t) AR.tensao -= T.t;
  BOTLOG.push('tec ' + u.id + ' ' + k);
  if (T.alvo === 'si') await T.run(u); else if (T.area) await T.run(u, alvo[0], alvo[1], T.area(u, alvo[0], alvo[1])); else if (T.alvo === 'casa') await T.run(u, alvo[0], alvo[1]); else await T.run(u, unidadeEm(alvo[0], alvo[1]));
  return true;
}
escolherCasa = async function (u, pred) { for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (pred(x, y)) return { x, y }; return null; };
list = async function () { return 0; };
const _botVez0 = botVez;
botVez = async function (u) {
  if (u.id === 'bau' && !u.humano) {
    for (let g = 0; g < 2 && podeSoltar3() && u.ap >= 3; g++) { let c = null; for (let y = u.y - 2; y <= u.y + 2 && !c; y++) for (let x = u.x - 2; x <= u.x + 2 && !c; x++) if (ad({ x, y }, u) >= 1 && ad({ x, y }, u) <= 2 && andavel(x, y) && !unidadeEm(x, y)) c = [x, y]; if (!c) break; u.ap -= 3; await soltar(u, c[0], c[1], criaturasLivres3()[0]); BOTLOG.push('soltar'); }
    for (const k of ['s_lamber', 's_combo', 's_ordem', 's_instigar']) if (u.ap >= 2) await usaTecBot(u, k);
  }
  if (u.invocada) { for (const k of tecsDe3(u)) if (u.ap >= 2) await usaTecBot(u, k); }
  return _botVez0(u);
};
