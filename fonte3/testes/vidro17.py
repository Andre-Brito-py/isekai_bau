import asyncio, sys
from playwright.async_api import async_playwright
VW=[(1280,580),(844,390),(390,844)]
SETUP="""()=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,t3:1,tutTensao3:1,tutNoite3:1,tutQuebra3:1,tutPrep3:1,d20Primeiro3:1,tutCosta6:1,tutEngolir3:1,c5Fim3:1,c6Init:1,c6Santa:1,c6Martelo:1,olhado14:1,c5Amp3:1};
nasceFilhote3('Gaia');entraTiago3();UI.stack.length=0;vila3();
for (const m of G.grupo3) while ((m.lv || 1) < 52) { m.lv = (m.lv || 1) + 1; m.mhp = Math.round(m.mhp * 1.04 + 4); m.mmp = Math.round((m.mmp || 0) * 1.03 + 2); m.atkF += 2; m.atkM += 2; m.defF += 1; m.defM += 1; }
for (const m of G.grupo3) { m.hp=m.mhp; m.mp=m.mmp; } }"""
async def run(vw, tag):
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':vw[0],'height':vw[1]})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+(e.stack or '')[:300])); pg.on('console', lambda m: errs.append('C:'+m.text[:200]) if m.type=='error' else None)
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.evaluate(SETUP)
    shot=lambda n: pg.locator('#screen').screenshot(path=f'v17_{tag}_{n}.png')
    # 1) cena da Orla (avança algumas falas)
    await pg.evaluate("()=>{window._f=orla17();}")
    for i in range(9): await pg.wait_for_timeout(500); await pg.keyboard.press('KeyZ')
    await pg.wait_for_timeout(500); await shot('orla')
    for i in range(60): await pg.wait_for_timeout(150); await pg.keyboard.press('KeyZ')
    await pg.wait_for_timeout(500); await shot('orla2')
    print(tag,'flags tampa', await pg.evaluate("()=>G.flags.lumeTampa17"), errs[:3])
    # 2) a cidade
    await pg.evaluate("()=>{UI.stack.length=0;V.fade=0;window._c=copa17();}")
    await pg.wait_for_timeout(1500); await shot('copa')
    for k in ['ArrowRight']*12+['ArrowUp']*10: await pg.keyboard.down(k); await pg.wait_for_timeout(120); await pg.keyboard.up(k)
    await pg.wait_for_timeout(500); await shot('copa2')
    print(tag,'cidade', errs[:3])
    # 3) arena de vidro com magos
    await pg.evaluate("()=>{CID12.ativo=false;UI.stack.length=0;V.fade=0;void arena3({inimigos:['batedor17','escriba17','cantora17','vespa17'],bioma:'clareira',seed:31,hora:11*60,vidro:true,fosca:0.6});}")
    for k in range(4): await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ')
    await pg.evaluate("()=>{UI.stack.length=0;const e=AR.u.find(x=>x.id==='escriba17');const o=AR.u.find(x=>x.lado==='p');const M=MOVES3.escriba17[1];e.x=Math.min(COLS-2,o.x+4);e.y=o.y;void usarMove3(e,M,o);}")
    await pg.wait_for_timeout(900); await shot('mago')
    print(tag,'arena', await pg.evaluate("()=>[AR.vidro17, arvoresVid17().length, arvoresVid17().filter(a=>a.c.vid17==='limpa').length]"), errs[:3])
    # 4) chefe
    await pg.evaluate("()=>{AR=null;UI.stack.length=0;G.flags.lumeTampa17=false;void arena3({inimigos:['ithrien17','olho17','batedor17'],bioma:'clareira',seed:77,hora:11*60,vidro:true,fosca:0.75,rende:{ithrien17:0.35}});}")
    for k in range(4): await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ')
    await pg.wait_for_timeout(600); await shot('chefe')
    print(tag,'fim', errs[:5]); await b.close()
async def main():
  for vw in VW[:int(sys.argv[1]) if len(sys.argv)>1 else 3]: await run(vw, str(vw[0]))
if __name__=="__main__": asyncio.run(main())
