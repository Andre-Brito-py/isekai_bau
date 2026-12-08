import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1280,'height':580}); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+(e.stack or '')[:300]))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});}")
    await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(400); await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(600)
    await pg.evaluate("()=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,t3:1,c2Init3:1,c2Nome3:1,c2Exp3:1,tutExp7:1,tutTensao3:1,tutNoite3:1,tutQuebra3:1,tutPrep3:1,d20Primeiro3:1,tutArena3:1};G.hora3=10*60;vila3().nome='Vale do Baú';UI.stack.length=0;V.fade=0; void expedicao3('bosque');}")
    await pg.wait_for_timeout(1500); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(600)
    await pg.evaluate("()=>{ const p=EX7.M.pats[1]; p.x=EX7.px+5; p.y=EX7.py; }")
    for i in range(20):
      await pg.wait_for_timeout(400)
      sc = await pg.evaluate("()=>V.scene")
      if sc=='arena': break
      await pg.keyboard.press('KeyZ')
    print('cena', sc)
    await pg.wait_for_timeout(1500)
    await pg.evaluate("()=>{UI.stack.length=0; for(const e of AR.u) if(e.lado==='e') e.hp=0; checarFim&&checarFim();}")
    for i in range(40):
      await pg.wait_for_timeout(300)
      if await pg.evaluate("()=>V.scene==='cena' && !!EX7 && !EX7.ocup"): break
      await pg.keyboard.press('KeyZ')
    print('volta', await pg.evaluate("()=>[V.scene, !!EX7, EX7&&EX7.ocup, EX7&&EX7.M.pats.map(p=>p.ativo)]"))
    await pg.locator('#screen').screenshot(path='ex7_c.png')
    print(errs[:3]); await b.close()
asyncio.run(main())
