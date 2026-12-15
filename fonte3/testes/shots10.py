import asyncio, sys, json
from playwright.async_api import async_playwright
from c7flow import SETUP
SC = json.loads(open(sys.argv[1]).read())
async def main():
  vw = [(1280,580),(844,390),(390,844)][int(sys.argv[2]) if len(sys.argv)>2 else 0]
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':vw[0],'height':vw[1]})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+(e.stack or '')[:300]))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.evaluate(SETUP); await pg.evaluate("()=>{window.KILLMS=999999;V.fade=1;G.flags.c9Fim=1;G.flags.c10Band='tampa';G.flags.c8Marechal=1;}")
    for name, js, w in SC:
      await pg.evaluate("()=>{AR=null;UI.stack.length=0;}")
      await pg.evaluate(js); await pg.wait_for_timeout(w)
      await pg.screenshot(path=f'sh10_{name}_{vw[0]}.png')
    print(vw, errs[:3]); await b.close()
asyncio.run(main())
