import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1280,'height':580})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+' '+(e.stack or '')[:300]))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}")
    await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(400); await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(600)
    await pg.evaluate("()=>{aplicarHer2(HER2_PADRAO);G.flags={t3:1,tutTensao3:1,tutNoite3:1,tutQuebra3:1,tutPrep3:1,d20Primeiro3:1,tutTiago3:1,tutArena3:1};UI.stack.length=0; arena3({inimigos:['cacador','cao'],seed:3,bioma:'clareira'});}")
    await pg.wait_for_timeout(1500)
    print('tecs', await pg.evaluate("()=>tecsDe3(AR.u.find(u=>u.id==='bau'))"))
    await pg.evaluate("()=>{UI.stack.length=0; const u=AR.u.find(u=>u.id==='bau'); const e=AR.u.find(q=>q.lado==='e'); e.x=u.x+1; e.y=u.y; AR.tensao=60; window._t=usarTec3(u,'tesouro6');}")
    for i in range(12):
      await pg.wait_for_timeout(200)
      if i==6: await pg.locator('#screen').screenshot(path='tes1.png')
    await pg.wait_for_timeout(1500); await pg.locator('#screen').screenshot(path='tes2.png')
    print(await pg.evaluate("()=>{const u=AR.u.find(u=>u.id==='bau'); return [u.armaT6&&u.armaT6.nm, armaDe(u).nm, AR.msg.map(m=>m.s)]}"))
    print(errs[:4]); await b.close()
asyncio.run(main())
