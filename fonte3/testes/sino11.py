import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch()
    for (W,H) in [(1280,580),(844,390),(390,844)]:
      pg=await b.new_page(viewport={'width':W,'height':H})
      errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
      await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
      await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
      if W==1280:
        for ini in ['sinoSelado','sinoDesperto']:
          await pg.evaluate("(i)=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,t3:1,tutTensao3:1,tutNoite3:1,tutQuebra3:1,tutPrep3:1,d20Primeiro3:1,tutCosta6:1};UI.stack.length=0;vila3(); void arena3({inimigos:[i],bioma:'pedreira',seed:3131,hora:3*60});}",ini)
          for k in range(6): await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ')
          await pg.evaluate("()=>{UI.stack.length=0}"); await pg.wait_for_timeout(300)
          await pg.locator('#screen').screenshot(path=f'sino_bat_{ini}.png')
          print(await pg.evaluate("()=>{const u=AR.u.find(x=>x.lado==='e');const c=u.spr(0,'',u);const a=u.spr(0,'atk',u);return [u.nome,c.width,c.height,a.width,a.height]}"))
          await pg.evaluate("()=>{AR=null}")
      await pg.evaluate("()=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,c5Fim3:1,c5Amp3:1,t3:1,d20Primeiro3:1};UI.stack.length=0;V.fade=0;void campanarioSino11();}")
      for k in range(4): await pg.wait_for_timeout(1800); await pg.keyboard.press('KeyZ')
      await pg.wait_for_timeout(2500)
      await pg.locator('#screen').screenshot(path=f'sino_cena_{W}.png')
      for k in range(4): await pg.wait_for_timeout(1500); await pg.keyboard.press('KeyZ')
      await pg.wait_for_timeout(2500); await pg.locator('#screen').screenshot(path=f'sino_cena2_{W}.png')
      print(W,errs[:3]); await pg.close()
    await b.close()
asyncio.run(main())
