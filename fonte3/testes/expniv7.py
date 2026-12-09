import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']); pg=await b.new_page(viewport={'width':1280,'height':580}); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+(e.stack or '')[:300]))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});}")
    await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(400); await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(600)
    await pg.evaluate("()=>{aplicarHer2(HER2_PADRAO);G.her2.evoLume='lareira';G.flags={c1Fim3:1,t3:1,c2Init3:1,c2Nome3:1,c2Exp3:1,c2Fim3:1,c3Fim3:1,c4Fim3:1,c5Fim3:1,tutExp7:1,tutTensao3:1,tutNoite3:1,tutQuebra3:1,tutPrep3:1,d20Primeiro3:1,tutArena3:1,expSemMini7:3};G.hora3=10*60;G.cobres3=0;vila3().nome='Vale do Baú';UI.stack.length=0;V.fade=0; void expedicao3('pedreira');}")
    for i in range(10):
      await pg.wait_for_timeout(500)
      if await pg.evaluate("()=>!!EX7 && !UI.top()"): break
      await pg.keyboard.press('KeyZ')
    print('trilha', await pg.evaluate("()=>JSON.stringify([EX7.M.tier, EX7.M.mini, EX7.M.pats.map(p=>p.ids)])"))
    await pg.evaluate("()=>{for(const p of EX7.M.pats) p.ativo=false; EX7.px=(EXW7-9)*16; EX7.py=7*16+4;}")
    await pg.wait_for_timeout(500); await pg.locator('#screen').screenshot(path='en_trilha.png')
    await pg.evaluate("()=>{EX7.px=(EXW7-7)*16;}")
    for i in range(20):
      await pg.wait_for_timeout(400)
      if await pg.evaluate("()=>V.scene==='arena'"): break
      await pg.keyboard.press('KeyZ')
    await pg.wait_for_timeout(1500)
    print('arena', await pg.evaluate("()=>JSON.stringify([AU.curName, AR.forca7, AR.u.filter(e=>e.lado==='e').map(e=>[e.nome,e.mhp,e.atkF,e.chefe||false])])"))
    await pg.locator('#screen').screenshot(path='en_arena.png')
    await pg.evaluate("()=>{UI.stack.length=0; for(const e of AR.u) if(e.lado==='e') e.hp=0; checarFim();}")
    for i in range(40):
      await pg.wait_for_timeout(350)
      if await pg.evaluate("()=>!EX7 && V.scene!=='arena' && !UI.top()"): break
      await pg.keyboard.press('KeyZ')
    print('fim', await pg.evaluate("()=>JSON.stringify([vila3().mat, G.cobres3, G.inspira3, Object.keys(eq3().inv).length])"))
    print(errs[:3]); await b.close()
asyncio.run(main())
