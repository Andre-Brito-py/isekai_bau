import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1280,'height':580},has_touch=True)
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});}")
    await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(400); await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(600)
    await pg.evaluate("()=>{aplicarHer2(HER2_PADRAO);G.her2.evoLume='alvorada';G.flags={c1Fim3:1,t3:1,c2Init3:1,c2Nome3:1,c2Exp3:1};G.hora3=10*60;vila3().nome='Vale do Baú';UI.stack.length=0;V.fade=0;void sede3();}")
    await pg.wait_for_timeout(2500)
    await pg.evaluate("()=>{press('menu'); setTimeout(()=>release('menu'),100);}")
    await pg.wait_for_timeout(800)
    print('menu aberto', await pg.evaluate("()=>{const w=UI.top(); return w&&w.o&&w.o.title}"))
    await pg.locator('#screen').screenshot(path='mn7.png')
    print(errs[:3]); await b.close()
asyncio.run(main())
