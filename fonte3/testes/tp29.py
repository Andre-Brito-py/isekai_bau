import asyncio
from playwright.async_api import async_playwright
from c10flow import SETUP
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':844,'height':390})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+(e.stack or '')[:300]))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.evaluate(SETUP)
    await pg.evaluate("()=>{G.flags.tampa29=1;G.flags.nomeTampa29='Tampinha';window.KILLMS=999999;UI.stack.length=0;arena3({inimigos:['cao','cao'],bioma:'clareira',hora:600});V.fade=0;}")
    await pg.wait_for_timeout(1500)
    r=await pg.evaluate("""async()=>{ AR.auto=true; const u=AR.u.find(o=>o.id==='bau'); const L=tecsDe3(u); await TEC3.chamarTampa29.run(u); const t=AR.u.find(o=>o.id==='tampinhaG'); const e=AR.u.find(o=>o.lado==='e'); AR.eco29={M:MOVES3.cao?MOVES3.cao[0]:{nm:'x',pow:1},e}; const h0=e.hp; await TEC3.eco29.run(t,e); return [L.includes('chamarTampa29'), !!t, tecsDe3(t).join(','), h0, e.hp, t&&t.x]; }""")
    await pg.wait_for_timeout(600); await pg.screenshot(path='tp29.png')
    print(r, errs[:3]); await b.close()
asyncio.run(main())
