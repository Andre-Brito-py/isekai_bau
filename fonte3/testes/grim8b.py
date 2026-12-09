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
    await pg.wait_for_timeout(1500)
    for i in range(10):
      await pg.wait_for_timeout(300)
      if await pg.evaluate("()=>!!(UI.top()&&UI.top().o&&UI.top().o.batalha6)"): break
      await pg.keyboard.press('KeyZ')
    await pg.evaluate("()=>{UI.stack.length=0; const u=AR.u.find(q=>q.id==='bau'); u.ap=9; u.mp=200; window._m=menuGrimorio3(u);}")
    await pg.wait_for_timeout(400); await shot(pg,'g8b_menu.png')
    print(await pg.evaluate("()=>UI.top().o.items.map(i=>i.label)"))
    await pg.keyboard.press('Escape'); await pg.keyboard.press('KeyX'); await pg.wait_for_timeout(300)
    await pg.evaluate("()=>{UI.stack.length=0; const u=AR.u.find(q=>q.id==='bau'); const e=AR.u.find(q=>q.lado==='e'); u.ap=9; void lancarPagina3(u,{e1:'vao',e2:'brasa',f:'dardo',t:'g'},e.x,e.y);}")
    for k in [150,350,600]:
      await pg.wait_for_timeout(k if k==150 else 200); await shot(pg,f'g8b_fx{k}.png')
    print(errs[:4]); await b.close()
asyncio.run(main())
