import asyncio,sys
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch()
    for W,H in [(1280,580),(844,390),(390,844)]:
      pg=await b.new_page(viewport={'width':W,'height':H}); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
      await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
      await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
      await pg.evaluate("()=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,t3:1,c2Fim3:1,c3Init3:1};const V=vila3();V.mat={madeira:13,pedra:12,ferro:7,couro:18};V.pred={fogueira:1,palicada:1,torre:1,forja:1};UI.stack.length=0;void construir3();}")
      await pg.wait_for_timeout(800)
      n=await pg.evaluate("()=>Object.keys(PRED3).indexOf('ninho')")
      for i in range(n): await pg.keyboard.press('ArrowDown'); await pg.wait_for_timeout(120)
      await pg.wait_for_timeout(500); await pg.locator('#screen').screenshot(path=f'ninho_{W}.png')
      await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(2500); await pg.locator('#screen').screenshot(path=f'ninho2_{W}.png')
      print(W,n,errs[:2]); await pg.close()
    await b.close()
asyncio.run(main())
