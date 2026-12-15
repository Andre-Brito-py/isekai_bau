// ================= T3 v31: OS INVASORES DIANTE DO GUARDADO E DO DRAGÃO =================
// Pedido do usuário: "adicione reações dos invasores de ter um Guardado e um dragão; alguns podem achar que é mentira, um
// truque; outros acreditam e ficam com medo".
// 1) CENA "DO OUTRO LADO DO RIO" (antes da 2ª noite no vale): soldados da Coroa em volta do fogo discutindo se é verdade.
//    Muda com o resultado da Guarda Avançada (c30Guarda): se os batedores sumiram, o medo cresce.
// 2) NA LUTA: soldados da Coroa (lanceiro7, besteiro7, acendedor7, cacador7, batedor17, escriba17) que enfrentam o dragão
//    e/ou o mordomo-Guardado sorteiam no começo: CRÊ (com medo: FRACO) ou DUVIDA ("é truque"). A cada rodada em que o
//    dragão/Guardado seguem de pé, um dos que duvidam pode "ver com os próprios olhos" e virar (FRACO; às vezes TONTO).
//    O Mastim de Dobra encolhe o rabo diante do dragão. Os chefes e as Capas Cinzas não entram nisso (têm REACAO19).
//    Não roda no Cap. 10 (AR.m10). Uma vez por luta no sorteio; conversões no máx. 1 por rodada.
const COROA31 = ['lanceiro7', 'besteiro7', 'acendedor7', 'cacador7', 'batedor17', 'escriba17'];
const nAmp31 = () => G.flags.nomeAmp3 || 'Horácio';
const R31 = {
  duvida: {
    d: ['Dragão? É lagarto grande com tinta dourada. Já vi isso em feira, por dois cobres.', 'Se fosse dragão de verdade já tinha comido a gente. Viu? Não comeu. Truque.', 'Isso aí é pano e vara. Tem dois meninos lá dentro. Aposto meu soldo.', 'Fumaça e espelho. Todo vale sem lei tem um ilusionista.'],
    a: ['Guardado? É um velho de colete com um relógio de bolso. A Chancelaria inventa monstro pra pagar menos hora extra.', 'O relógio que rouba os anos... — Minha avó também contava essa. Depois dormia de boca aberta.', 'Um mordomo. Mandaram um batalhão por causa de um MORDOMO.'],
    x: ['Um dragão E um Guardado no mesmo vale de roça? Alguém na Chancelaria bebeu.', 'Eu não vim de tão longe pra ter medo de história de ninar.']
  },
  medo: {
    d: ['Ele RESPIROU... e a minha lança esquentou na mão.', 'Ninguém falou de dragão quando eu assinei! NINGUÉM!', 'Sargento... os olhos dele seguem a gente. Truque não segue a gente.', 'Eu tenho três filhos. Três. Eu tenho três filhos.'],
    a: ['Minha mãe tinha um quadro desse relógio na parede. Ela rezava pra ele não vir.', 'Não olha pro relógio. Não olha pro relógio. Quem olha perde um ano.', 'Ele está... arrumando a luva. No meio da luta. Quem faz isso não tem medo de NADA.'],
    x: ['Os Sete eram verdade. Os Sete eram verdade e a gente marchou na direção deles.', 'Um Guardado de pé ao lado de um dragão. Isso é a página do fim do mundo no livro da capela.']
  },
  vira: {
    d: ['...Tá. Tá bom. Não é tinta. NÃO É TINTA!', 'Pano não queima assim. PANO NÃO QUEIMA ASSIM!', 'Ele me olhou. O lagarto da feira me OLHOU.'],
    a: ['O relógio fez tique e eu perdi um minuto. Eu SENTI o minuto ir embora!', 'Ele parou a minha lança no ar. Com um dedo. De luva.', 'Velho de colete... — VELHO DE COLETE NENHUM!']
  },
  mastim: 'O Mastim de Dobra encolhe o rabo e uiva baixinho para o dragão.'
};
const p31 = L => L[Math.floor(Math.random() * L.length)];
function quem31() { if (!AR) return ''; const d = AR.u.some(u => u.lado === 'p' && u.hp > 0 && u.id === 'filhote'), a = AR.u.some(u => u.lado === 'p' && u.hp > 0 && u.id === 'ampulhetaG'); return d && a ? 'x' : d ? 'd' : a ? 'a' : ''; }
const linha31 = (tipo, q) => p31(q === 'x' ? R31[tipo].x || R31[tipo].d : R31[tipo][q] || R31[tipo].d);
{ const _nr31 = novaRodada; novaRodada = function () {
  try {
    if (AR && !AR.m10) {
      const q = quem31();
      if (q && AR.rodada === 0 && !AR.r31) { AR.r31 = { duv: [] };
        const sold = AR.u.filter(e => e.lado === 'e' && e.hp > 0 && COROA31.includes(e.id));
        const msgs = []; let crê = null, duv = null;
        for (const e of sold) { if (Math.random() < 0.45) { aplicarEst3(e, 'fraco', 1, 100, true); crê = crê || e; } else { AR.r31.duv.push(e); duv = duv || e; } }
        if (duv) msgs.push(duv.nome + ': "' + linha31('duvida', q) + '"');
        if (crê) msgs.push(crê.nome + ' (com medo, FRACO): "' + linha31('medo', q) + '"');
        if (q !== 'a') for (const e of AR.u) if (e.lado === 'e' && e.hp > 0 && e.id === 'mastim7' && Math.random() < 0.6) { aplicarEst3(e, 'fraco', 1, 100, true); if (!msgs.some(m => m === R31.mastim)) msgs.push(R31.mastim); }
        msgs.slice(0, 3).forEach((m, i) => setTimeout(() => { if (AR && !AR.fimFeito) falaArena(m); }, 900 + i * 1400));
      } else if (q && AR.r31 && AR.rodada >= 1) {
        AR.r31.duv = AR.r31.duv.filter(e => e.hp > 0);
        if (AR.r31.duv.length && Math.random() < 0.5) { const e = AR.r31.duv.shift(), qq = q === 'x' ? (Math.random() < 0.5 ? 'd' : 'a') : q;
          aplicarEst3(e, 'fraco', 1, 100, true); if (Math.random() < 0.3) aplicarEst3(e, 'tonto', 1, 100);
          setTimeout(() => { if (AR && !AR.fimFeito) { falaArena(e.nome + ' (agora acredita): "' + linha31('vira', qq) + '"'); try { num(e, 'MEDO', '#ffd890'); } catch (er) { } } }, 700); }
      }
    }
  } catch (er) { }
  return _nr31.apply(this, arguments); }; }

// ---------- a cena do acampamento ----------
const SARG31 = { k: 'sarg31', pele: '#a87a58', cab: '#2a2420', corte: 'curto', roupa: '#2a3a6a', roupa2: '#c8b070', colete: true, voz: 220 };
const SOLD31 = [Object.assign({}, RECRUTA7, { k: 'sold31a', pele: '#e0b890', cab: '#8a5a2a', voz: 600 }), Object.assign({}, RECRUTA7, { k: 'sold31b', pele: '#6a4a34', cab: '#1a1410', voz: 480 }), Object.assign({}, RECRUTA7, { k: 'sold31c', pele: '#d8a880', cab: '#c8a050', voz: 680 })];
WHO.sarg31 = { name: () => 'Sargento Teodoro', portrait: () => retrato5(SARG31), voice: () => sfx('blip', 220), col: '#e8ecf4' };
WHO.sold31a = { name: () => 'Soldado Bento', portrait: () => retrato5(SOLD31[0]), voice: () => sfx('blip', 600), col: '#e8ecf4' };
WHO.sold31b = { name: () => 'Soldado Ulisses', portrait: () => retrato5(SOLD31[1]), voice: () => sfx('blip', 480), col: '#e8ecf4' };
WHO.sold31c = { name: () => 'Recruta Davi', portrait: () => retrato5(SOLD31[2]), voice: () => sfx('blip', 680), col: '#e8ecf4' };
async function outroLado31() {
  const F = G.flags; if (F.c31Lado) return; F.c31Lado = true;
  V.scene = 'card3'; await cartao3(['Enquanto isso,', 'do outro lado do rio.'], { n: 130 });
  cena3(t => { bgAcamp7(t); const x = 220 + Math.round((W - 320) / 2), y = 152; luz3(x, y - 6, 60, '#ffb060', 0.45); bx.fillStyle = '#4a2a18'; bx.fillRect(x - 9, y - 3, 18, 3); const fl = Math.floor(t / 6) % 3; bx.fillStyle = '#ff7a30'; bx.fillRect(x - 6, y - 10 - fl, 12, 8 + fl); bx.fillStyle = '#ffd060'; bx.fillRect(x - 3, y - 14 + fl, 6, 9); }, so7([atP7(SARG31, 96, 178), atP7(SOLD31[0], 130, 180), atP7(SOLD31[1], 196, 180), atP7(SOLD31[2], 226, 182)])); await fadeIn(12);
  await say('* Uma fogueira entre as tendas. Quatro homens de farda azul. Ninguém está dormindo, e ninguém admite que é por isso.');
  if (F.c30Guarda === 'win') {
    await say('Os batedores não voltaram. Quatro homens e um mastim. Saíram ontem pelo raso e não voltaram.', 'sold31b');
    await say('Desertaram. Viram o tamanho do vale, viram o tamanho do soldo, e foram pra casa. Eu faria igual.', 'sarg31');
    await say('O mastim não deserta, sargento. Cachorro não tem casa pra voltar.', 'sold31b');
  } else {
    await say('O batedor voltou mancando. Ficou a noite inteira sem falar. Só repetia: "dourado, dourado, dourado".', 'sold31b');
    await say('Caiu do barranco e bateu a cabeça. Amanhã ele lembra do próprio nome.', 'sarg31');
  }
  await say('Na minha vila contavam do relógio que anda. O tal Guardado. Diz que ele olha pra você e você perde um ano. — Dizem que lá no vale ele atende pelo nome de ' + nAmp31() + '.', 'sold31a');
  await say('Um ano? Eu perco um ano toda vez que leio uma ordem da Chancelaria. — É TRUQUE, Bento. Dragão é lagarto pintado. Guardado é velho com relógio. Um vale de roça inventou dois monstros pra assustar soldado. E funciona. Olha pra vocês.', 'sarg31');
  await say('Sargento... se é truque, por que mandaram quinhentas lanternas?', 'sold31c');
  await say('* O sargento abre a boca. Fecha. Mexe na fogueira com um galho, mais tempo que o necessário.');
  await say('Porque a Coroa gosta de exagerar. — Dorme, Davi.', 'sarg31');
  await say('* Do outro lado do rio, bem longe, alguma coisa grande respira. O fogo da fogueira se deita para o lado contrário do vento, só por um instante.');
  await say('* Ninguém comenta. O Ulisses, devagar, puxa a manta até o queixo. O Davi tira um terço do bolso. O Bento olha para a lua e confere se ela ainda está no mesmo lugar.');
  await say('...É truque. — É truque.', 'sarg31');
  await fadeOut(12);
}
{ const _e2r = enquanto2_7; enquanto2_7 = async function () { try { await outroLado31(); } catch (e) { } return _e2r.apply(this, arguments); }; }
