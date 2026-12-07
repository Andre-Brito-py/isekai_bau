import asyncio, sys, json
from playwright.async_api import async_playwright
LUTAS = json.loads(sys.argv[1]); N = int(sys.argv[2]) if len(sys.argv) > 2 else 3
async def main():
  async with async_playwright() as p:
    b = await p.chromium.launch(); pg = await b.new_page(viewport={'width': 960, 'height': 540})
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}")
    await pg.add_script_tag(path='/home/claude/t3test/bot.js')
    if len(sys.argv) > 3: await pg.add_script_tag(path=sys.argv[3])
    await pg.evaluate("()=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,t3:1,tutTensao3:1,tutNoite3:1,tutQuebra3:1,tutPrep3:1,tutTiago3:1,d20Primeiro3:1};UI.stack.length=0;vila3();}")
    for nome, cfg, setup in LUTAS:
      if setup: await pg.evaluate(setup)
      for i in range(N):
        task = asyncio.ensure_future(pg.evaluate("cfg=>rodaLuta(cfg)", cfg))
        for _ in range(900):
          if task.done(): break
          await pg.keyboard.press('KeyZ'); await asyncio.sleep(0.25)
        if not task.done(): print(nome, 'TIMEOUT', await pg.evaluate("()=>AR&&[AR.rodada,AR.u.map(u=>u.id+':'+u.hp)]")); task.cancel(); continue
        print(nome, i, task.result(), flush=True)
    print('log', await pg.evaluate("()=>{const c={};for(const x of BOTLOG)c[x]=(c[x]||0)+1;return JSON.stringify(c).slice(0,600)}"), 'errs', errs[:3])
    await b.close()
asyncio.run(main())
