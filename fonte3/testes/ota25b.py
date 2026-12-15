import asyncio
from playwright.async_api import async_playwright
from c7flow import SETUP
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':844,'height':390})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.evaluate(SETUP); await pg.evaluate("()=>{Object.assign(G.flags,{c5Fim3:1,c5Amp3:1,c3Init3:1,sinoFim11:1,nomeSino11:'Badaró'});delete G.flags.ota25Amp;delete G.flags.ota25Sino;UI.stack.length=0;V.fade=1;sede3();}")
    for i in range(160):
      await pg.wait_for_timeout(120)
      if await pg.evaluate("()=>!!G.flags.ota25Sino && V.scene!=='card3' && !UI.top()"): break
      await pg.keyboard.press('KeyZ')
    print(await pg.evaluate("()=>[G.flags.ota25Amp,G.flags.ota25Sino,V.scene]"), errs[:3]); await b.close()
asyncio.run(main())
