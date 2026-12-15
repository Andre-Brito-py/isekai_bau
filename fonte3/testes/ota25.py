import asyncio
from playwright.async_api import async_playwright
from c7flow import SETUP
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':844,'height':390})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.evaluate(SETUP); await pg.evaluate("()=>{Object.assign(G.flags,{c5Fim3:1,c5Amp3:1,sinoFim11:1,nomeSino11:'Badaró'});UI.stack.length=0;V.fade=0;}")
    for hh in [8,11,15,20,23]:
      for d in range(4):
        await pg.evaluate(f"()=>{{G.hora3={d}*1440+{hh}*60;}}")
        r=await pg.evaluate("()=>[noBau25('amp'),noBau25('sino'),vmAgenda({k:'amp'})[0],vmAgenda({k:'sino'})[0]].join(',')")
        print(hh,d,r)
    await pg.evaluate("()=>{G.hora3=11*60;window.D25=false;(async()=>{await conversar3('otavio');await conversar3('otavio');await conversar3('otavio');await conversar3('otavio');})().then(()=>D25=true).catch(e=>D25='ERR '+e.message)}")
    for i in range(400):
      await pg.wait_for_timeout(100)
      if await pg.evaluate("()=>D25"): break
      if i==30: await pg.screenshot(path='ota25.png')
      await pg.keyboard.press('KeyZ')
    print(await pg.evaluate("()=>[D25,G.flags.ota25Amp,G.flags.ota25Sino,G.flags.ota25n]"), errs[:3]); await b.close()
asyncio.run(main())
