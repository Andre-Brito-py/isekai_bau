import asyncio
from playwright.async_api import async_playwright
from drag18b import SETUP
async def main():
  async with async_playwright() as p:
    for vw in [(1280,580),(390,844)]:
      b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':vw[0],'height':vw[1]})
      errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+(e.stack or '')[:300]))
      await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
      await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
      await pg.evaluate(SETUP); await pg.evaluate("()=>{G.flags.dragFase18=4; filhote3().el='brasa';}")
      await pg.evaluate("()=>{V.fade=0;cena3(t=>bgVale3(t),[]);void (SEDE_SUB3.filhoteV||SEDE_EXTRA3.find(x=>x.k==='filhoteV')).run();}")
      await pg.wait_for_timeout(1200); await pg.locator('#screen').screenshot(path=f'd18c_{vw[0]}_panel.png')
      await pg.evaluate("()=>{UI.stack.length=0;V.fade=0;void arena3({inimigos:['capanga','capanga','cao'],bioma:'clareira',seed:3,hora:12*60});}")
      await pg.wait_for_timeout(1500)
      await pg.evaluate("()=>{UI.stack.length=0;const f=AR.u.find(x=>x.id==='filhote');const e=AR.u.filter(x=>x.lado==='e')[0];e.hp=e.mhp=99999;f.x=e.x-3;f.y=e.y;void TEC3.soproMaior18.run(f,e);}")
      await pg.wait_for_timeout(500); await pg.locator('#screen').screenshot(path=f'd18c_{vw[0]}_luta.png')
      await pg.wait_for_timeout(2500); print(vw, errs[:3]); await b.close()
asyncio.run(main())
