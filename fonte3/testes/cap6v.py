import asyncio
from playwright.async_api import async_playwright
exec(open('fama6.py').read().split('async def shot')[0].split('from playwright.async_api import async_playwright')[1])
async def shot(pg,n): await pg.locator('#screen').screenshot(path=n)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':960,'height':480})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+' '+(e.stack or '')[:300]))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}")
    await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(400); await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(600)
    await pg.evaluate(SETUP); await pg.evaluate("()=>{nasceFilhote3('Tição');G.flags.sinais6=1;}")
    print('hist', await pg.evaluate("()=>HIST_EXTRA3.map(f=>f()).filter(Boolean).map(h=>h.nm)"))
    await pg.evaluate("()=>{correRota6=async()=>false; void c6Abertura();}")
    shots={6:'c6_conselho',16:'c6_bus1',24:'c6_bus2',34:'c6_salgema',44:'c6_santa'}
    for i in range(50):
      await pg.wait_for_timeout(450)
      if i in shots: await shot(pg,shots[i]+'.png')
      await pg.keyboard.press('KeyZ')
    print('pt', await pg.evaluate("()=>[G.flags.c6Pt,G.flags.visto_salgema]"))
    # rota map
    await pg.evaluate("()=>{UI.stack.length=0;V.fade=0;cena3(t=>desenhaRota6(COSTA6,t,'a1'),[]);}"); await pg.wait_for_timeout(600); await shot(pg,'c6_rota.png')
    await pg.add_script_tag(path='/home/claude/t3test/bot.js')
    await pg.evaluate("()=>{UI.stack.length=0; void arena3({inimigos:['caranguejoSal','afogado','gaivotaSal'],seed:5,costa:true,bioma:'pedreira',hora:12*60});}"); await pg.wait_for_timeout(2000); await shot(pg,'c6_arena1.png')
    await pg.evaluate("()=>{UI.stack.length=0; void arena3({inimigos:['leviata','ancora'],seed:6,costa:true,bioma:'pedreira',hora:17*60});}"); await pg.wait_for_timeout(2000); await shot(pg,'c6_boss.png')
    await pg.evaluate("()=>{UI.stack.length=0; void arena3({inimigos:['faroleiro','afogado'],seed:7,costa:true,bioma:'pedreira',hora:21*60});}"); await pg.wait_for_timeout(2000); await shot(pg,'c6_mini.png')
    print(errs[:4]); await b.close()
asyncio.run(main())
