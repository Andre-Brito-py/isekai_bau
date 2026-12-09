import asyncio, sys
from playwright.async_api import async_playwright
SETUP="""()=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,t3:1,tutTensao3:1,tutNoite3:1,tutQuebra3:1,tutPrep3:1,d20Primeiro3:1,tutEngolir3:1,c2Fim3:1,c3Fim3:1,c4Fim3:1,c5Fim3:1,c6Init:1,c6Santa:1,c6Martelo:1,c6Vidro:1,avisoDom3:1};
nasceFilhote3('Gaia');entraTiago3();UI.stack.length=0;vila3(); filhote3().lv=45; }"""
async def run(vw):
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':vw[0],'height':vw[1]})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+(e.stack or '')[:300]))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.evaluate(SETUP)
    await pg.evaluate("()=>{V.fade=1;void vilaMapa3();}")
    n=0
    for i in range(140):
      await pg.wait_for_timeout(250)
      if i in (8,40,75,110): await pg.locator('#screen').screenshot(path=f'd18_{vw[0]}_{n}.png'); n+=1
      await pg.keyboard.press('KeyZ')
    print(vw,'fase',await pg.evaluate("()=>[G.flags.dragFase18, fase18(), tecsDe3(filhote3())]"), errs[:3])
    await pg.evaluate("()=>{UI.stack.length=0;V.fade=0;void arena3({inimigos:['capanga','capanga','cao'],bioma:'clareira',seed:3,hora:12*60});}")
    await pg.wait_for_timeout(1500); await pg.keyboard.press('KeyX'); await pg.wait_for_timeout(400)
    await pg.locator('#screen').screenshot(path=f'd18_{vw[0]}_luta.png')
    print(vw, errs[:3]); await b.close()
async def main():
  for vw in [(1280,580),(844,390),(390,844)][:int(sys.argv[1])]: await run(vw)
if __name__=="__main__": asyncio.run(main())
