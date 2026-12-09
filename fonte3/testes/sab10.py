import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1280,'height':580})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(600)
    await pg.evaluate("()=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,t3:1,c2Fim3:1,c3Fim3:1,sabreFica3:1};UI.stack.length=0;vila3(); cena3(t=>{bx.fillStyle='#3a4a3a';bx.fillRect(0,0,W,H)},[atorEu(90,182),{x:170,y:186,img:t=>sabreArt(Math.floor(t/20),'')}]); window._d=false; CONV_EXTRA3.find(q=>q.k==='sabre').run({}).then(()=>window._d=true);}")
    for i in range(24):
      await pg.wait_for_timeout(500)
      if i==3: await pg.locator('#screen').screenshot(path='sab10.png')
      await pg.keyboard.press('KeyZ')
    print(await pg.evaluate("()=>[window._d, G.flags.nomeSabre10, WHO.sabre.name(), CONV_EXTRA3.find(q=>q.k==='sabre').label]"), errs[:3]); await b.close()
asyncio.run(main())
