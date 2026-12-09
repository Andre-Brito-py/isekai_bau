import asyncio, sys
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1280,'height':580})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(600)
    for i,ini in enumerate([['sabre','cacador'],['leiloeiro','bauPedagio'],['faroleiro','vesper6'],['kaarvo','ampulheta']]):
      await pg.evaluate("(ini)=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,t3:1,tutTensao3:1,tutNoite3:1,tutQuebra3:1,tutPrep3:1,d20Primeiro3:1,tutCosta6:1};UI.stack.length=0;vila3(); void arena3({inimigos:ini,bioma:'campo',seed:3,hora:12*60, costa: ini[0]==='leviata'});}", ini)
      for k in range(6): await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ')
      await pg.evaluate("()=>{UI.stack.length=0}"); await pg.wait_for_timeout(300)
      await pg.locator('#screen').screenshot(path=f'ar10_{i}.png')
      await pg.evaluate("()=>{AR=null}")
    print(errs[:3]); await b.close()
asyncio.run(main())
