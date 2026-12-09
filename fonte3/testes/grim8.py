import asyncio, sys
from playwright.async_api import async_playwright
async def shot(pg,n): await pg.locator('#screen').screenshot(path=n)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch()
    for (vw,vh,tag) in [(1280,580,'L'),(844,390,'M'),(390,844,'S')]:
      pg=await b.new_page(viewport={'width':vw,'height':vh})
      errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
      await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
      await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});}")
      await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(400); await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(600)
      await pg.evaluate("()=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,t3:1};UI.stack.length=0;grim3().paginas.push({e1:'vao',e2:'brasa',f:'onda',t:'g',m:'foco',q:true}); void telaGrimorio8();}")
      await pg.wait_for_timeout(500); await shot(pg,f'g8_{tag}_1.png')
      for _ in range(4): await pg.keyboard.press('ArrowDown'); await pg.wait_for_timeout(80)
      await pg.wait_for_timeout(600); await shot(pg,f'g8_{tag}_2.png')
      await pg.keyboard.press('ArrowDown'); await pg.wait_for_timeout(80); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(500)
      # mesa: e2 row -> right x3
      await pg.keyboard.press('ArrowDown'); await pg.wait_for_timeout(80)
      for _ in range(2): await pg.keyboard.press('ArrowRight'); await pg.wait_for_timeout(80)
      await pg.wait_for_timeout(300); await shot(pg,f'g8_{tag}_3.png')
      await pg.keyboard.press('ArrowRight'); await pg.wait_for_timeout(80)
      await pg.wait_for_timeout(300); await shot(pg,f'g8_{tag}_3b.png')
      await pg.keyboard.press('ArrowLeft'); await pg.wait_for_timeout(80)
      for _ in range(4): await pg.keyboard.press('ArrowDown'); await pg.wait_for_timeout(80)
      await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400)
      # traça com setas em círculo
      seq=['ArrowUp','ArrowRight','ArrowDown','ArrowLeft']
      for k in range(3):
        for i,a in enumerate(seq):
          await pg.keyboard.down(a); await pg.wait_for_timeout(60)
          if i: await pg.keyboard.up(seq[i-1])
          await pg.wait_for_timeout(60)
        if k==1: await shot(pg,f'g8_{tag}_4.png')
      await pg.keyboard.up('ArrowLeft'); await pg.wait_for_timeout(300); await shot(pg,f'g8_{tag}_5.png')
      await pg.wait_for_timeout(1200)
      for _ in range(3): await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400)
      await shot(pg,f'g8_{tag}_6.png')
      print(tag, await pg.evaluate("()=>JSON.stringify(grim3().paginas.map(p=>[nomePagina3(p),nomeFus8(p),p.q]))+' tinta '+tintaTotal8()"), errs[:3])
      await pg.close()
    await b.close()
asyncio.run(main())
