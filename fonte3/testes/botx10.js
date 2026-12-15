{ const _bv = botVez; botVez = async function (u) {
  try {
    if (AR && u.lado === 'p' && !u.morador7) {
      const L = tecsDe3(u), rec = u.rec || {}, ok = k => L.includes(k) && !(rec[k] > 0) && u.ap >= TEC3[k].ac;
      const usa = async (k, o) => { const T = TEC3[k]; u.ap -= T.ac; (u.rec = u.rec || {})[k] = (T.rec || 0) + 1; BOTLOG.push('tec ' + k); if (T.alvo === 'si') await T.run(u); else await T.run(u, o); };
      const pil = L.filter(k => k.startsWith('pil10_') && ok(k));
      if (pil.length && AR.rodada >= 2) await usa(pil[0]);
      if (ok('apagar10') && lanternas9().some(([a, b]) => Math.abs(a - u.x) + Math.abs(b - u.y) <= 1)) await usa('apagar10');
      if (ok('ficha10') && AR.amb10 > 0) { const a = AR.u.find(o => o.id === 'adaC10' && o.hp > 0); if (a && ad(a, u) <= 4) await usa('ficha10', a); }
      if (AR.m10 === 'adaB' && AR.porta10 === 1 && u.ap >= 2) { u.st.guarda = 1; u.ap -= 2; BOTLOG.push('guarda'); }
    }
  } catch (e) { BOTLOG.push('ERRX ' + e.message); }
  if (!AR || AR.fimFeito) return; return _bv.apply(this, arguments); }; }
