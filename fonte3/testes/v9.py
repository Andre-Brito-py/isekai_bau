import asyncio, sys
from playwright.async_api import async_playwright
exec(open('fama6.py').read().split('async def shot')[0].split('from playwright.async_api import async_playwright')[1])
VW,VH,TAG=(int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]) if len(sys.argv)>3 else (1280,580,'L')
async def shot(pg,n): await pg.locator('#screen').screenshot(path=n)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':VW,'height':VH})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+(e.stack or '')[:300]))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}")
    await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(400); await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(600)
    await pg.evaluate(SETUP); await pg.evaluate("()=>{entraTiago3(); G.flags.avisoForm9b=1; G.hora3=10*60; vila3().mat={madeira:20,pedra:20,ferro:20,couro:10}; G.cobres3=900; UI.stack.length=0; void sede3();}")
    await pg.wait_for_timeout(1500)
    for i in range(4): await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(300)
    # formação
    await pg.evaluate("()=>{UI.stack.length=0; void telaFormacao7();}"); await pg.wait_for_timeout(500)
    await pg.keyboard.press('ArrowRight'); await pg.keyboard.press('ArrowRight'); await pg.keyboard.press('ArrowRight'); await pg.wait_for_timeout(200); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(300)
    await shot(pg,f'v9_{TAG}_form.png'); await pg.keyboard.press('KeyX'); await pg.wait_for_timeout(400)
    print(await pg.evaluate("()=>G.grupo3.map(m=>m.id)"))
    for k in ['forja','barracao','cozinha','tenda','casa']:
      await pg.evaluate(f"()=>{{UI.stack.length=0; const o=VMG.objs.find(o=>o.k==='{k}')||{{k:'{k}',v:0}}; window._done=false; interior9('{k}', o).then(()=>window._done=true);}}")
      await pg.wait_for_timeout(700)
      await pg.keyboard.down('ArrowUp'); await pg.wait_for_timeout(500); await pg.keyboard.up('ArrowUp')
      await pg.keyboard.down('ArrowLeft'); await pg.wait_for_timeout(300); await pg.keyboard.up('ArrowLeft')
      await pg.wait_for_timeout(200); await shot(pg,f'v9_{TAG}_{k}.png')
      if k=='forja':
        await pg.evaluate("()=>{void telaForja9();}"); await pg.wait_for_timeout(500); await shot(pg,f'v9_{TAG}_forjar.png')
        await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(600)
        for i in range(4): await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(350)
        await pg.keyboard.press('KeyX'); await pg.wait_for_timeout(300); await pg.keyboard.press('KeyX'); await pg.wait_for_timeout(300)
        print('inv', await pg.evaluate("()=>Object.keys(eq3().inv).filter(k=>k.startsWith('f9'))"))
      await pg.evaluate("()=>{UI.stack.length=0}"); await pg.keyboard.press('KeyX'); await pg.wait_for_timeout(800)
      print(k, await pg.evaluate("()=>window._done"))
    print(errs[:4]); await b.close()
asyncio.run(main())
