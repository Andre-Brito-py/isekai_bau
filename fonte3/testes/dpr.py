import asyncio
from playwright.async_api import async_playwright
from drag18b import SETUP
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch()
    for vw in [(844,390),(390,844)]:
      ctx=await b.new_context(viewport={'width':vw[0],'height':vw[1]},device_scale_factor=3,is_mobile=True,has_touch=True); pg=await ctx.new_page()
      await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
      await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
      await pg.evaluate(SETUP); await pg.evaluate("()=>{V.fade=0;void vilaMapa3();}"); await pg.wait_for_timeout(2500)
      print(vw, await pg.evaluate("()=>{const r=cvs.getBoundingClientRect();return [cvs.width,cvs.height,Math.round(r.width),Math.round(r.height),W,S.toFixed(2)]}"))
      await pg.screenshot(path=f'dpr_{vw[0]}.png'); await ctx.close()
    await b.close()
asyncio.run(main())
