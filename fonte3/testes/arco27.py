import asyncio, sys
from playwright.async_api import async_playwright
from c10flow import SETUP
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1280,'height':580})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+(e.stack or '')[:300]))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.evaluate(SETUP)
    print(await pg.evaluate("()=>[temFlecha27(), (eq3().inv||{}).flechaErrou17]"))
    await pg.evaluate("()=>{ const E=eq3(); E.inv.flechaErrou17=(E.inv.flechaErrou17||0)+1; delete G.flags.arco27Primeiro; window.KILLMS=999999; UI.stack.length=0; arena3({inimigos:['cao','cao','cao'],bioma:'clareira',hora:600}); V.fade=0; }")
    await pg.wait_for_timeout(1500)
    await pg.evaluate("()=>{ const u=AR.u.find(o=>o.id==='bau'); const e=AR.u.find(o=>o.lado==='e'); e.x=Math.min(COLS-1,u.x+4); e.y=u.y; window.R27=null; UI.stack.length=0; TEC3.tesouro6.run(u).then(()=>R27=[u.armaT6&&u.armaT6.r, u.armaT6&&u.armaT6.nm, e.hp+'/'+e.mhp, !!e.st.marcado, e.st.revelado]).catch(x=>R27='ERR '+x.message); }")
    for i in range(30):
      await pg.wait_for_timeout(100)
      if i==12: await pg.screenshot(path='arco_a.png')
    await pg.wait_for_timeout(1500); await pg.screenshot(path='arco_b.png')
    print(await pg.evaluate("()=>R27"))
    rs=await pg.evaluate("async()=>{ const u=AR.u.find(o=>o.id==='bau'); AR.auto=true; const c={}; for(let i=0;i<200;i++){ u.armaT6=null; for(const e of AR.u) if(e.lado==='e') e.hp=e.mhp; await TEC3.tesouro6.run(u); const r=u.armaT6? u.armaT6.r:'?'; c[r]=(c[r]||0)+1;} return JSON.stringify(c); }")
    print(rs, errs[:3]); await b.close()
asyncio.run(main())
