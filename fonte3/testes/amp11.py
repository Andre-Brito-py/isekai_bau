import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch()
    for (W,H) in [(1280,580),(844,390),(390,844)]:
      pg=await b.new_page(viewport={'width':W,'height':H})
      errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
      await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
      await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(600)
      if W==1280:
        await pg.evaluate("()=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,t3:1,tutTensao3:1,tutNoite3:1,tutQuebra3:1,tutPrep3:1,d20Primeiro3:1,tutCosta6:1};UI.stack.length=0;vila3(); void arena3({inimigos:['ampulheta','kaarvo'],bioma:'campo',seed:3,hora:12*60});}")
        for k in range(6): await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ')
        await pg.evaluate("()=>{UI.stack.length=0}"); await pg.wait_for_timeout(300)
        await pg.locator('#screen').screenshot(path='amp11_bat.png')
        print(await pg.evaluate("()=>{const u=AR.u.find(x=>x.k==='ampulheta'||/ampul/i.test(x.nome||''));const c=u&&u.spr(0,'',u);const v=vmSprNPC({k:'amp',dir:[0,1],anda:false},0);const a=ampulhetaArt(0,'');return [c&&c.width,c&&c.height,v.width,v.height,a.width,a.height]}"))
        await pg.evaluate("()=>{AR=null}")
      await pg.evaluate("()=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,c5Fim3:1,t3:1};UI.stack.length=0;void (async()=>{await cena3('salao',[{x:150,y:150,img:ampulhetaArt(0,'')}]);})(); setTimeout(()=>void say('Visitas. — Ah. AH. Perdão, perdão: faz trezentos anos que ninguém desce sem pressa. Sejam muito bem-vindos à hora de Auren.','amp'),300)}")
      await pg.wait_for_timeout(4000)
      await pg.locator('#screen').screenshot(path=f'amp11_fala_{W}.png')
      print(W,errs[:3]); await pg.close()
    await b.close()
asyncio.run(main())
