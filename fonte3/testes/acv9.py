import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page()
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    print(await pg.evaluate("""()=>{aplicarHer2(HER2_PADRAO);G.flags={};const v=Object.entries(EQ3).map(([k,e])=>valorItem9(e)).sort((a,b)=>a-b);
      return [pontosAcervo9(), nivelAcervo9(), v.length, v.slice(0,5), v.slice(-8), v.reduce((a,b)=>a+b,0)]}"""))
    await b.close()
asyncio.run(main())
