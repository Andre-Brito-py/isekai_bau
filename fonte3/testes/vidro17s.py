import asyncio, sys
from playwright.async_api import async_playwright
from vidro17 import SETUP
CENAS=[('acamp','acampamento17()',14),('final','finalVidro17()',58),('conselho','conselho17()',6),('espelho','(async()=>{await espelho17();})()',8),('candida','depoisCandida17()',9)]
async def main():
  async with async_playwright() as p:
    for vw in [(390,844),(844,390)]:
      b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':vw[0],'height':vw[1]})
      errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+(e.stack or '')[:300]))
      await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
      await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
      await pg.evaluate(SETUP)
      for nm,fn,n in CENAS:
        await pg.evaluate("(fn)=>{UI.stack.length=0;V.fade=0;window._x=eval(fn);}", fn)
        for i in range(n): await pg.wait_for_timeout(450); await pg.keyboard.press('KeyZ')
        await pg.wait_for_timeout(700); await pg.locator('#screen').screenshot(path=f'v17s_{vw[0]}_{nm}.png')
        for i in range(80): await pg.wait_for_timeout(80); await pg.keyboard.press('KeyZ')
      print(vw, errs[:3]); await b.close()
asyncio.run(main())
