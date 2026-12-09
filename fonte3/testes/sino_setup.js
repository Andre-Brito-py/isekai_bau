window.SETUP_SINO = () => { nasceFilhote3('Tição'); entraTiago3(); G.flags.c5Fim3 = 1; G.flags.c5Amp3 = 1; G.flags.c6Santa = 1;
  for (const m of G.grupo3) while ((m.lv || 1) < 52) { m.lv = (m.lv || 1) + 1; m.mhp = Math.round(m.mhp * 1.04 + 4); m.mmp = Math.round((m.mmp || 0) * 1.03 + 2); m.atkF += 2; m.atkM += 2; m.defF += 1; m.defM += 1; }
  return G.grupo3.map(m => m.id + ' ' + m.lv + ' ' + m.mhp + ' ' + m.atkF); };
