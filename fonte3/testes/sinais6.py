import asyncio
from playwright.async_api import async_playwright
exec(open('fama6.py').read().split('async def shot')[0].split('from playwright.async_api import async_playwright')[1])
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':960,'height':480})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}")
    await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(400); await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(600)
    await pg.evaluate(SETUP)
    await pg.evaluate("()=>{Object.assign(G.flags,{aprendizes6:1,guilda6:1,guildaEsc6:'ensina',dominio6:1,dominioDia6:0,nomeDom6:'Reino da Tampa'});G.flags.ofic6.feitos.letreiro=1;}")
    await pg.evaluate("()=>{UI.stack.length=0; window._dd=false; descansar3().then(()=>window._dd=true);}")
    for i in range(60):
      await pg.wait_for_timeout(300)
      if await pg.evaluate("()=>window._dd"): break
      if i==12: await pg.locator('#screen').screenshot(path='si_1.png')
      await pg.keyboard.press('KeyZ')
    print('sinais', await pg.evaluate("()=>G.flags.sinais6"))
    await pg.evaluate("()=>{UI.stack.length=0;V.fade=0;void sede3();}"); await pg.wait_for_timeout(1500); await pg.evaluate("()=>{void telaReinos6();}"); await pg.wait_for_timeout(600); await pg.keyboard.press('ArrowDown'); await pg.wait_for_timeout(300); await pg.locator('#screen').screenshot(path='si_2.png')
    print(errs[:3]); await b.close()
asyncio.run(main())
