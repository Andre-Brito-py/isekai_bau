import asyncio, sys
from playwright.async_api import async_playwright
W,H=int(sys.argv[1]),int(sys.argv[2])
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':W,'height':H})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+(e.stack or '')[:300]))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.evaluate("()=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,t3:1,c2Fim3:1,c3Init3:1,tutCidade12:0};entraTiago3();G.grupo3.sort((a,b)=>({bau:0,lume:1,tiago:2,rita:3}[a.id]??9)-({bau:0,lume:1,tiago:2,rita:3}[b.id]??9));G.hora3=17*60;UI.stack.length=0;V.fade=0;void aurenHub3();}")
    await pg.wait_for_timeout(2500); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(1500)
    for i in range(60):
      if await pg.evaluate("()=>CID12.ativo && !UI.top()"): break
      await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400)
    await pg.wait_for_timeout(600)
    await pg.locator('#screen').screenshot(path=f'c12_a_{W}.png')
    async def anda(k,ms):
      await pg.keyboard.down(k); await pg.wait_for_timeout(ms); await pg.keyboard.up(k)
    await anda('ArrowRight',2500); await pg.locator('#screen').screenshot(path=f'c12_b_{W}.png')
    await anda('ArrowUp',3500); await anda('ArrowRight',3000); await pg.locator('#screen').screenshot(path=f'c12_c_{W}.png')
    # teleporta para perto da feira e usa
    print(await pg.evaluate("()=>CID12.ativo"))
    await pg.keyboard.press('KeyX'); await pg.wait_for_timeout(800); await pg.locator('#screen').screenshot(path=f'c12_d_{W}.png')
    await pg.keyboard.press('Escape'); await pg.wait_for_timeout(300)
    # noite
    await pg.evaluate("()=>{G.hora3=22*60}"); await pg.wait_for_timeout(500); await pg.locator('#screen').screenshot(path=f'c12_e_{W}.png')
    print(errs[:3]); await b.close()
asyncio.run(main())
