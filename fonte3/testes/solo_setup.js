window.SOLO = (sobe) => { const _pp = partyPadrao3; partyPadrao3 = () => [G.grupo3.find(m => m.id === 'bau')];
  for (const m of G.grupo3) for (let i = 0; i < sobe; i++) { m.lv++; m.mhp = Math.round(m.mhp * 1.04 + 4); m.mmp = Math.round((m.mmp || 0) * 1.03 + 2); m.atkF += 2; m.atkM += 2; m.defF += 1; m.defM += 1; }
  const b = G.grupo3.find(m => m.id === 'bau'); return b.lv + ' ' + b.mhp; };
