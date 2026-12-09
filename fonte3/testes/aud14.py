import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':844,'height':390})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+(e.stack or '')[:300]))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.evaluate("()=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,t3:1,c2Fim3:1,c3Init3:1,d20Primeiro3:1};UI.stack.length=0;V.fade=0;window._f=false;audiencia3().then(()=>window._f=true);}")
    shot=False
    for i in range(150):
      if await pg.evaluate("()=>window._f"): break
      if not shot and await pg.evaluate("()=>!!G.flags.presenca14"): 
        await pg.wait_for_timeout(1200); await pg.locator('#screen').screenshot(path='aud14.png'); shot=True
      await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(300)
    print(await pg.evaluate("()=>[window._f,G.flags.presenca14]"), errs[:3]); await b.close()
asyncio.run(main())
