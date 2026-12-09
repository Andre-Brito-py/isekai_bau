import asyncio
from playwright.async_api import async_playwright
exec(open('fama6.py').read().split('async def shot')[0].split('from playwright.async_api import async_playwright')[1])
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1280,'height':580})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}")
    await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(400); await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(600)
    await pg.evaluate("()=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,t3:1,c2Fim3:1,c3Init:1};UI.stack.length=0;vila3();entraTiago3();}")
    print(await pg.evaluate("()=>[G.grupo3.map(m=>m.id), FORMA_OK3(), typeof SEDE_SUB3, SEDE_SUB3&&Object.keys(SEDE_SUB3), SEDE_EXTRA3.map(q=>q.k+':'+(!q.cond||q.cond()))]"))
    await pg.evaluate("()=>{const X=SEDE_EXTRA3.find(q=>q.k==='grupoC'); void X.run();}")
    await pg.wait_for_timeout(500); print(await pg.evaluate("()=>UI.top().o.items.map(i=>i.label)"))
    print(errs[:3]); await b.close()
asyncio.run(main())
