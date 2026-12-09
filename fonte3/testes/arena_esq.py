import asyncio
from playwright.async_api import async_playwright
async def shot(pg,n): await pg.locator('#screen').screenshot(path=n)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1280,'height':580})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+' '+(e.stack or '')[:300]))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}")
    await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(400); await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(600)
    await pg.evaluate("()=>{aplicarHer2(HER2_PADRAO);G.flags={t3:1,tutTensao3:1,tutNoite3:1,tutQuebra3:1,tutPrep3:1,d20Primeiro3:1,tutTiago3:1,tutArena3:1};UI.stack.length=0; window._p=arena3({inimigos:['cacador','cao','cao','besteiro'],seed:3,bioma:'clareira'});}")
    for i in range(30):
      await pg.wait_for_timeout(300)
      t = await pg.evaluate("()=>UI.top()&&UI.top().type")
      if t=='list' and await pg.evaluate("()=>!!(UI.top().o&&UI.top().o.batalha6)"): break
      await pg.keyboard.press('KeyZ')
    await shot(pg,'h_menu.png')
    print('mp', await pg.evaluate("()=>AR.u.filter(u=>u.lado==='p').map(u=>u.id+' '+u.mp+'/'+u.mmp)"))
    # golpe: escolher alvo
    print(await pg.evaluate("()=>AR.u.filter(u=>u.lado==='p').map(u=>u.id+' '+u.x+','+u.y+' dir '+u.dir)"), await pg.evaluate("()=>AR.u.filter(u=>u.lado!=='p').map(u=>u.x+','+u.y)"))
    await pg.evaluate("()=>{UI.stack.length=0}"); await pg.wait_for_timeout(300); await shot(pg,'ar_esq.png')
    print(errs[:4]); await b.close()
asyncio.run(main())
