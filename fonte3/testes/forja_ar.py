import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1280,'height':580})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(600)
    await pg.evaluate("()=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,t3:1,tutTensao3:1,tutNoite3:1,tutQuebra3:1,tutPrep3:1,d20Primeiro3:1};UI.stack.length=0;vila3(); void arena3({inimigos:['vesper6','lanterna6','brasaFria'],forja:true,bioma:'pedreira',seed:12,hora:12*60});}")
    for i in range(8):
      await pg.wait_for_timeout(500); await pg.keyboard.press('KeyZ')
    await pg.evaluate("()=>{UI.stack.length=0}"); await pg.wait_for_timeout(400)
    await pg.locator('#screen').screenshot(path='forja_ar.png')
    await pg.evaluate("()=>{novaRodada();}"); await pg.wait_for_timeout(800)
    await pg.locator('#screen').screenshot(path='forja_ar2.png')
    print(errs[:3]); await b.close()
asyncio.run(main())
