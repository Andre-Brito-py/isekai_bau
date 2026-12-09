import asyncio, sys
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':844,'height':390})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+(e.stack or '')[:300]))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.evaluate("()=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,t3:1,c2Fim3:1,c3Init3:1,tutCidade12:1,c3Chegou3:1};G.hora3=11*60;UI.stack.length=0;V.fade=0;window._h=aurenHub3();}")
    for i in range(60):
      if await pg.evaluate("()=>CID12.ativo && !UI.top()"): break
      await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400)
    async def vai(x,y,dx,dy):
      # reabre o mapa no ponto e encara
      await pg.evaluate("([x,y,dx,dy])=>{CID12.pos.baixo=[x*16+8,y*16+14];}",[x,y,dx,dy])
    async def tela(n): await pg.locator('#screen').screenshot(path=n)
    # 1) a feira: barraca em (9,16); ficar em (10,17) olhando para cima
    await pg.evaluate("()=>{}")
    # teleporte direto mexendo no P via fechamento: saímos pelo bolso -> salvar e voltamos
    await pg.keyboard.press('KeyX'); await pg.wait_for_timeout(500); await tela('c12f_0.png')
    t=await pg.evaluate("()=>UI.top()&&UI.top().title"); print('bolso',t)
    await pg.keyboard.press('Escape'); await pg.wait_for_timeout(500)
    # anda até a barraca: da chegada (1,18) para direita até x=10 e cima
    async def anda(k,ms):
      await pg.keyboard.down(k); await pg.wait_for_timeout(ms); await pg.keyboard.up(k)
    await anda('ArrowRight',1800); await anda('ArrowUp',600); await pg.wait_for_timeout(200)
    await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(900)
    print('feira ->', await pg.evaluate("()=>[UI.top()&&UI.top().title, CID12.ativo]")); await tela('c12f_1.png')
    print(errs[:3]); await b.close()
asyncio.run(main())
