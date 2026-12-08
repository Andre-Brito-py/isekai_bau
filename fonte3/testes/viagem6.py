import asyncio
from playwright.async_api import async_playwright
exec(open('fama6.py').read().split('async def shot')[0].split('from playwright.async_api import async_playwright')[1])
async def shot(pg,n): await pg.locator('#screen').screenshot(path=n)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':960,'height':480})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}")
    await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(400); await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(600)
    await pg.evaluate(SETUP); await pg.evaluate("()=>{UI.stack.length=0;V.fade=0;void sede3();}"); await pg.wait_for_timeout(1500)
    await pg.evaluate("()=>{G.flags.tutViagem6=1;window._r=null; viajarVao6().then(r=>window._r=r||'x');}")
    await pg.wait_for_timeout(500)
    await pg.wait_for_timeout(600); await shot(pg,'vg_mapa.png')
    for k in ['ArrowRight','ArrowRight']: await pg.keyboard.press(k); await pg.wait_for_timeout(300)
    await shot(pg,'vg_mapa2.png'); print('sel ok')
    await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(700); await shot(pg,'vg_rasgo.png')
    for i in range(20):
      await pg.wait_for_timeout(500)
      if i==4: await shot(pg,'vg_dest.png')
      if await pg.evaluate("()=>UI.top()&&UI.top().title&&UI.top().title.startsWith('Auren')"): await shot(pg,'vg_auren.png'); await pg.keyboard.press('ArrowDown'); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(500); await pg.keyboard.press('ArrowDown');await pg.keyboard.press('ArrowDown'); await pg.keyboard.press('KeyZ'); continue
      await pg.keyboard.press('KeyZ')
    print('r', await pg.evaluate("()=>window._r"), errs[:4]); await b.close()
asyncio.run(main())
