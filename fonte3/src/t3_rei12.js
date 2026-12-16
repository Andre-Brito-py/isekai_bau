// ================= T3: MINI-CHEFES DA EXPEDIÇÃO PODEM SER ENGOLIDOS (v12) =================
// Pergunta do usuário: "dá pra capturar os semi-chefes, como o javali rei?". Antes não dava (mini7 marcava cap=false).
// Agora: o mini-chefe de um acampamento pode ser engolido SE a espécie dele é de bicho que cabe (Javali-Rei, Lobo Velho do
// Bosque); gente e máquina (Chefe da Pedreira, Barão, Carroça-Mímica, Sentinela Rachada) continuam fora.
// Custa mais: só com 20% da vida ou menos (os comuns: 40%). Vira uma criatura REI no inventário vivo: nome próprio,
// já entra no nível 4, e +50% de vida e +25% de ataque quando solta (soma com o Batizar). Bandeira c.rei12.
const REI12 = { pv: 1.5, atk: 1.25, limite: 0.2 };
// v41 (pedido do usuário, com print da Sentinela Rachada): máquina e mímico também cabem (Sentinela Rachada, Carroça-Mímica). Gente continua fora.
const REI_MAQ12 = ['sentinela', 'imitador'];
{ const _en = engolir; engolir = async function (u, o) {
  if (!o || !o.mini7) return _en.apply(this, arguments);
  if (!(INIM3[o.id] && (INIM3[o.id].cap || REI_MAQ12.includes(o.id)))) return _en.apply(this, arguments);   // gente: "grande demais" (v41: máquina e mímico agora cabem)
  if (o.hp > o.mhp * REI12.limite) { u.dir = [Math.sign(o.x - u.x), Math.sign(o.y - u.y)]; falaArena(o.nome + ' é um CHEFE: só cabe com 20% da vida ou menos.'); sfx('cancel'); u.st.atk = 12; await wait(20); return; }
  const n0 = G.criaturas.length; o.cap = true; await _en.apply(this, arguments);
  if (G.criaturas.length > n0) { const c = G.criaturas[G.criaturas.length - 1]; c.rei12 = true; c.nome = o.nome; c.lv = Math.max(c.lv || 1, 4);
    if (REI_MAQ12.includes(o.id) && !G.flags.tutMaq41) { G.flags.tutMaq41 = true; await say(o.id === 'imitador' ? '[...Um mímico engoliu um mímico. Ele está lá dentro olhando para as paredes como quem reconhece a casa. — Eu acho que ele está com inveja da decoração.]' : '[Uma máquina inteira no inventário vivo. Ela continua fazendo tique-taque lá dentro. — Eu vou ter que me acostumar com isso na hora de dormir.]', 'sis'); }
    if (!G.flags.tutRei12) { G.flags.tutRei12 = true; await say('[Um REI no inventário vivo. Ele não vai obedecer de graça. — Mas quando sair da tampa, sai maior que os outros: mais vida, mais dente.]', 'sis'); } }
  else o.cap = false;
}; }
{ const _so = soltar; soltar = async function (u, x, y) {
  const n0 = AR.u.length; await _so.apply(this, arguments);
  const inv = AR.u.length > n0 ? AR.u[AR.u.length - 1] : null;
  if (inv && inv.cria && inv.cria.rei12) { inv.mhp = Math.round(inv.mhp * REI12.pv); inv.hp = inv.mhp; inv.atkF = Math.round(inv.atkF * REI12.atk); inv.atkM = Math.round((inv.atkM || 0) * REI12.atk); inv.defF += 6; inv.defM += 6; inv.rei12 = true;
    if (!inv.cria.batizado) inv.nome = inv.cria.nome; num(inv, 'REI', '#ffd890'); }
}; }
// uma coroinha dourada em cima do rei solto na luta (e do mini-chefe inimigo, para ele se destacar)
{ const _dr = drawArena3; drawArena3 = function () { const r = _dr.apply(this, arguments);
  if (AR) for (const o of AR.u) if (o.hp > 0 && (o.rei12 || o.mini7) && !o.capturado) { const X = Math.round(cxu(o)), Y = Math.round(cyu(o) - (o.alt12 || 34));
    bx.fillStyle = '#3a2a10'; bx.fillRect(X - 5, Y - 1, 11, 5); bx.fillStyle = '#ffd040'; bx.fillRect(X - 4, Y, 9, 3); bx.fillRect(X - 4, Y - 2, 1, 2); bx.fillRect(X, Y - 3, 1, 3); bx.fillRect(X + 4, Y - 2, 1, 2); bx.fillStyle = '#ff5a5a'; bx.fillRect(X, Y + 1, 1, 1); }
  return r; }; }
{ const _du = desenhaUnidade3; desenhaUnidade3 = function (u, t) { if (u && !u.alt12 && (u.rei12 || u.mini7)) { NAT10.on = true; try { const c0 = u.spr(0, '', u), c = meia(c0); u.alt12 = (c ? c.height : 30) + 4; } catch (e) { u.alt12 = 34; } finally { NAT10.on = false; } } return _du.apply(this, arguments); }; }
