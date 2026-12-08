import asyncio, sys
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); errs=[]
    for (vw,vh,pre) in [(1280,580,'w'),(390,844,'p')]:
      pg=await b.new_page(viewport={'width':vw,'height':vh}); pg.on('pageerror',lambda e:errs.append(str(e)))
      await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
      await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});}")
      await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(400); await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(600)
      for k in ['pedreira','estrada']:
        await pg.evaluate("k=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,t3:1,c2Init3:1,c2Nome3:1,c2Exp3:1,tutExp7:1};G.hora3=10*60;vila3().nome='Vale do Baú';UI.stack.length=0;V.fade=0; lutaVila3=async()=>'win'; void expedicao3(k);}", k)
        await pg.wait_for_timeout(1500); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(500)
        await pg.evaluate("()=>{ const o=EX7.M.objs.find(q=>q.tipo==='obst'); EX7.px=(o.x-2)*16+6; EX7.py=(o.y+1)*16+4; EX7.dir=[1,0]; }")
        await pg.wait_for_timeout(600); await pg.locator('#screen').screenshot(path=pre+'_x_'+k+'.png')
        await pg.evaluate("()=>{ EX7.acao={tipo:'menu'}; }"); await pg.wait_for_timeout(1500)
        await pg.keyboard.press('ArrowDown'); await pg.wait_for_timeout(200); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(2500)
        for i in range(4): await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(300)
      await pg.close()
    print(errs[:3]); await b.close()
asyncio.run(main())
