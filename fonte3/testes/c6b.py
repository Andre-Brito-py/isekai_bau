import asyncio, sys
from playwright.async_api import async_playwright
exec(open('fama6.py').read().split('async def shot')[0].split('from playwright.async_api import async_playwright')[1])
VW,VH,TAG=(int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]) if len(sys.argv)>3 else (1280,580,'L')
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':VW,'height':VH})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+' | '+(e.stack or '')[:400]))
    pg.on('console', lambda m: errs.append('console:'+m.text) if m.type=='error' else None)
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}")
    await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(400); await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(600)
    await pg.evaluate(SETUP); await pg.evaluate("()=>{nasceFilhote3('Tição');entraTiago3();G.flags.c6Init=1;G.flags.c6Pt=2;G.flags.c6Santa=1;G.flags.votos5=['brann','kaarvo','santa'];}")
    await pg.evaluate("()=>{window._L=[]; const _l=lutaRota6; lutaRota6=async(R,cfg)=>{window._L.push(cfg.inimigos.join('+')); return true;}; window._fim=false; c6Forja().then(()=>window._fim=true);}")
    k=0
    for i in range(700):
      await pg.wait_for_timeout(160)
      if i%12==0:
        await pg.locator('#screen').screenshot(path=f'c6b_{TAG}_{k:03d}.png'); k+=1
      if await pg.evaluate("()=>window._fim"): break
      await pg.keyboard.press('KeyZ')
    print(TAG, await pg.evaluate("()=>[window._fim, window._L, G.flags.c6Vesper, G.flags.c6Ano, G.flags.votos5, G.flags.c6Confissao, G.flags.c6Martelo]"))
    print(errs[:5]); await b.close()
asyncio.run(main())
