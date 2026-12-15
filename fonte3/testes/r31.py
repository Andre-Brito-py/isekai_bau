import asyncio
from c30flow import SETUP
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':844,'height':390})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.evaluate(SETUP); await pg.evaluate("()=>{G.flags.c30Guarda='win';G.flags.c7Sep=true;V.fade=1;window.D=0;window.FL=[];{const _f=falaArena;falaArena=function(x){FL.push((AR?AR.rodada:'-')+' '+x);return _f.apply(this,arguments)}};window.KILLMS=14000;outroLado31().then(()=>{D=1;delete G.flags.c30Guarda;return guardaAvancada30()}).then(()=>D=2)}")
    n=0
    for i in range(400):
      await pg.wait_for_timeout(150); d=await pg.evaluate("()=>[D,V.scene,AR&&AR.rodada]")
      if i%5==0: 
        if n<70: await pg.locator('#screen').screenshot(path=f'r31_{n:02d}.png'); n+=1
      if d[0]==2: break
      if d[1]!='arena': await pg.keyboard.press('KeyZ')
      else:
        await pg.evaluate("()=>{ if(AR&&AR.vez&&AR.vez.lado==='p'){ /* passa a vez */ } }"); await pg.keyboard.press('KeyZ')
    print(d, await pg.evaluate("()=>FL"), await pg.evaluate("()=>AR&&AR.r31&&AR.u.filter(u=>u.lado==='e').map(u=>u.id+':'+Object.keys(u.est||{}).join(','))"), errs[:3])
    await b.close()
asyncio.run(main())
