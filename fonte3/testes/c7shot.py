import asyncio, sys
from playwright.async_api import async_playwright
from c7flow import SETUP
async def run(vw, js, name, waits=(2500,), keys=0):
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':vw[0],'height':vw[1]})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+(e.stack or '')[:300]))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.evaluate(SETUP); await pg.evaluate("()=>{window.KILLMS=999999;}")
    await pg.evaluate(js)
    for i,w in enumerate(waits):
      await pg.wait_for_timeout(w)
      for k in range(keys): await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(150)
      await pg.screenshot(path=f'{name}_{vw[0]}_{i}.png')
    print(vw, name, errs[:3]); await b.close()
async def main():
  sizes=[(1280,580),(844,390),(390,844)]
  js=sys.argv[1]; name=sys.argv[2]; sel=[sizes[int(x)] for x in sys.argv[3].split(',')]
  waits=tuple(int(x) for x in sys.argv[4].split(',')) if len(sys.argv)>4 else (2500,)
  keys=int(sys.argv[5]) if len(sys.argv)>5 else 0
  for vw in sel: await run(vw, js, name, waits, keys)
asyncio.run(main())
