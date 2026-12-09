import asyncio, sys
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':844,'height':390})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+(e.stack or '')[:300]))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.evaluate("()=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,t3:1,c2Fim3:1,c3Fim3:1,c4Fim3:1,c5Fim3:1,c6Santa:1,c6Martelo:1,tutCidade12:1,aurenVao6:1,ninhoVao6:1};G.hora3=11*60;UI.stack.length=0;V.fade=0;}")
    for fn,m,chega in [('visitaSalgema6','salgema',[1,9]),('visitaForja6','forja',[4,20]),('visitaNinho6','ninho',[4,20]),('visitaAuren6','baixo',[1,18])]:
      await pg.evaluate("([fn,m,c])=>{UI.stack.length=0;CID12.pos[m]=[c[0]*16+8,c[1]*16+14];window._f=false;window[fn]().then(()=>window._f=true);}",[fn,m,chega])
      for i in range(20):
        if await pg.evaluate("()=>CID12.ativo && !UI.top()"): break
        await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(300)
      await pg.wait_for_timeout(500); await pg.locator('#screen').screenshot(path=f'c12v_{m}.png')
      await pg.keyboard.down('ArrowLeft'); await pg.keyboard.down('ArrowDown'); await pg.wait_for_timeout(1800); await pg.keyboard.up('ArrowLeft'); await pg.keyboard.up('ArrowDown')
      for i in range(10):
        if await pg.evaluate("()=>window._f"): break
        await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400)
      print(fn, await pg.evaluate("()=>[window._f, CID12.ativo]"))
    print(errs[:3]); await b.close()
asyncio.run(main())
