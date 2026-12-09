import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1280,'height':580})
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});}")
    await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(400); await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(600)
    await pg.evaluate("()=>{aplicarHer2(HER2_PADRAO);G.her2.evoLume='lareira';G.flags={c1Fim3:1,t3:1,c2Init3:1,c2Nome3:1,c2Exp3:1,tutExp7:1,forma6:'dragao'};G.hora3=12*60;vila3().nome='Vale do Baú';UI.stack.length=0;V.fade=0; lutaVila3=async()=>'win'; void expedicao3('bosque');}")
    for i in range(30):
      await pg.wait_for_timeout(300)
      if await pg.evaluate("()=>typeof EX7!=='undefined'&&!!EX7 && !UI.top() && !(typeof SAYQ!=='undefined'&&SAYQ.length)"): break
      await pg.keyboard.press('KeyZ')
    print(await pg.evaluate("()=>[!!UI.top(), EX7&&EX7.px]"))
    await pg.keyboard.down('ArrowRight'); await pg.wait_for_timeout(1200)
    print(await pg.evaluate("()=>[EX7.px,EX7.dir.join(),EX7.anda]"))
    await pg.locator('#screen').screenshot(path='d_and.png')
    await pg.keyboard.up('ArrowRight'); await pg.wait_for_timeout(500)
    await pg.locator('#screen').screenshot(path='d_par.png')
    await b.close()
asyncio.run(main())
