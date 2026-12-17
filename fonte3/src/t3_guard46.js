// ================= T3 v47: "INVOCAR GUARDADO" — UM MENU SÓ PARA OS GUARDADOS =================
// Pedido do usuário: "para os guardados (os três que já temos), deixe eles num menu de habilidade só, como 'invocar
// guardado', e escolhendo esse menu aparece qual dos três o jogador quer invocar". O dragão continua como está.
// Na lista de técnicas do baú, Chamar <Ampulheta>/<Sino>/<Caixa> viram UMA técnica: INVOCAR GUARDADO. Ao usar, abre a
// escolha; cada Guardado continua 1 vez por luta e com o próprio custo (a diferença de PM é cobrada na hora; cancelar
// devolve tudo).
const GUARD46 = ['chamarAmp', 'chamarSino', 'chamarCaixa45'];
TEC3.invocarGuardado46 = { quem: 'bau', lv: 1, nm: 'Invocar Guardado', ac: 4, t: 50, pm: 20, rec: 0, alvo: 'si',
  get d() { return 'Abre a tampa para um dos Guardados que moram no baú. Cada um vem 1 vez por luta, com o próprio custo. ' + GUARD46.filter(k => (TEC3.invocarGuardado46._donos || []).includes(k)).map(k => TEC3[k].nm.replace('Chamar ', '')).join(' · '); },
  run: async (u) => {
    const donos = TEC3.invocarGuardado46._donos || [], R = (u.rec = u.rec || {});
    const L = donos.map(k => { const T = TEC3[k], usado = (R[k] || 0) > 0, extra = Math.max(0, (T.pm || 0) - 20);
      return { k, label: T.nm.replace('Chamar ', ''), right: usado ? 'já veio' : (T.pm || 0) + 'PM', disabled: usado || u.mp < extra, d: T.d, extra }; });
    const j = await list({ x: mx3(u), y: 46, w: 150, title: 'Invocar Guardado', items: L, desc: n => L[n].d, descY: 196 });
    if (j < 0 || L[j].disabled) { u.ap += 4; u.mp += 20; falaArena('A tampa fecha de novo.'); return; }
    const k = L[j].k; u.mp -= L[j].extra; R[k] = 99;
    num(u, TEC3[k].nm.toUpperCase(), '#ffe8b0'); await TEC3[k].run(u);
  } };
{ const _td46 = tecsDe3; tecsDe3 = function (u) { let L = _td46.apply(this, arguments);
  if (!u || u.id !== 'bau') return L;
  const donos = GUARD46.filter(k => L.includes(k)); TEC3.invocarGuardado46._donos = donos;
  L = L.filter(k => !GUARD46.includes(k) && k !== 'invocarGuardado46');
  if (donos.length) L = L.concat(['invocarGuardado46']);
  return L; }; }
