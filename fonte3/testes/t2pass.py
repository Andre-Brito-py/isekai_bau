import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':844,'height':390})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file:///home/claude/rpg2/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{G.flags=G.flags||{};G.flags.c10Fim=1;G.hora=23*60;window.D2=false;const r=bancoFundo2();Promise.resolve(r).then(()=>D2=true);}")
    for i in range(60):
      await pg.wait_for_timeout(150)
      if i==6: await pg.screenshot(path='t2pass.png')
      if await pg.evaluate("()=>D2"): break
      await pg.keyboard.press('KeyZ')
    print(await pg.evaluate("()=>[D2,G.flags.passagem31, typeof heranca2==='function' && !!heranca2().flags.passagem31]"), errs[:3]); await b.close()
asyncio.run(main())
