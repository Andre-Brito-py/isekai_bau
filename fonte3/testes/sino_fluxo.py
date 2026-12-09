import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':844,'height':390})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.evaluate("()=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,c5Fim3:1,c5Amp3:1,t3:1,d20Primeiro3:1,c3SinoLido3:1};UI.stack.length=0;V.fade=0;lutaSino11=async()=>['win',{bau:300,lume:200,rita:400}];textInput=async()=>'';window._f=false;campanarioSino11().then(()=>window._f=true)}")
    k=0
    for i in range(400):
      await pg.wait_for_timeout(250)
      if i%10==0: await pg.locator('#screen').screenshot(path=f'sf_{k:03d}.png'); k+=1
      if await pg.evaluate("()=>window._f"): break
      await pg.keyboard.press('KeyZ')
    print(await pg.evaluate("()=>[window._f,G.flags.sinoFim11,G.flags.nomeSino11,tecsDe3(G.grupo3[0]).includes('chamarSino')]"))
    await pg.evaluate("()=>{UI.stack.length=0;vilaMapa3&&void vilaMapa3();}"); await pg.wait_for_timeout(2500)
    print(await pg.evaluate("()=>VM.npcs.filter(n=>n.k==='sino').map(n=>[n.x,n.y,n.sumiu,vmSprNPC(n,0).width])"))
    await pg.evaluate("()=>{const n=VM.npcs.find(n=>n.k==='sino');VM.cx=n.x-200;VM.cy=n.y-100;}"); await pg.wait_for_timeout(500)
    await pg.locator('#screen').screenshot(path='sf_vila.png')
    print(errs[:3]); await b.close()
asyncio.run(main())
