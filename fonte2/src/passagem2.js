// v-surpresa (pedido: "adicione coisas que eu não sei"; NÃO contar no chat): depois do fim da temporada, de noite, o banco do
// fundo do 31 guarda uma PASSAGEM presa na mola (linha 31, 02h40, a data daquela noite) com versos a lápis no verso, na letra
// do baú da Terra. A moça reconhece a letra e não lê. Ele guarda dentro da tampa. G.flags.passagem31 vai na herança; a
// Temporada 3 (t3_surpresas29.js) faz o resto.
function bancoFundo2() {
  const F = G.flags || {}, h = hora();
  if (!F.c10Fim || F.passagem31 || (h >= 6 * 60 && h < 20 * 60)) return false;
  return (async () => {
    await say('* O banco do fundo, de noite. A lua entra pela janela de trás e acende a mola solta do assento. Tem alguma coisa presa nela. Papel.');
    await say('* Uma passagem de ônibus, dobrada em quatro, amarelada. LINHA 31 — TERMINAL NORTE VIA CENTRO. 02h40. A data daquela noite.');
    await say('* No verso, a lápis, com letra apertada de quem escreve no colo com o ônibus balançando: versos. Quatro. Riscados e reescritos. O último sem risco nenhum.');
    await say('[...É letra da Terra. — É a SUA letra. Eu conheço a sua letra melhor do que você.]', 'cat');
    await say('[Eu não vou ler. Isso não é meu. — Guarda. Algumas coisas esperam a hora certa. Esta esperou muito. Pode esperar mais um pouco.]', 'cat');
    await say('* O baú guarda a passagem dentro da tampa, entre as lembranças, num canto onde nada amassa.');
    G.flags.passagem31 = true; if (typeof save2 === 'function') save2();
  })();
}
