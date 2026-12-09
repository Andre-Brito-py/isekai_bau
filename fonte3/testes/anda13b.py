import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1280,'height':580})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+(e.stack or '')[:300]))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.evaluate("()=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,t3:1,tutCidade12:1};G.hora3=11*60;UI.stack.length=0;V.fade=0;CID12.ult.auren='baixo';CID12.pos.baixo=[20*16+8,14*16+14];cidade12('auren',[{k:'volta',label:'v'}]);}")
    for i in range(8):
      await pg.wait_for_timeout(1300); await pg.locator('#screen').screenshot(path=f'tl_{i}.png')
    print(await pg.evaluate("()=>JSON.stringify(CID12.d.npcs.length)"), errs[:3]); await b.close()
asyncio.run(main())
