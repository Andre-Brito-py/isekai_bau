import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']); pg=await b.new_page(viewport={'width':1280,'height':580}); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+(e.stack or '')[:300]))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});}")
    await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(400)
    print('titulo', await pg.evaluate("()=>[AU.curName, !!AU.ctx]"))
    await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(600)
    await pg.evaluate("()=>{aplicarHer2(HER2_PADRAO);G.her2.evoLume='lareira';G.flags={c1Fim3:1,t3:1,c2Init3:1,c2Nome3:1,c2Exp3:1,tutExp7:1,tutTensao3:1,tutNoite3:1,tutQuebra3:1,tutPrep3:1,d20Primeiro3:1,tutArena3:1};G.hora3=10*60;vila3().nome='Vale do Baú';UI.stack.length=0;V.fade=0;void sede3();}")
    await pg.wait_for_timeout(2500); print('vila', await pg.evaluate("()=>AU.curName"))
    await pg.evaluate("()=>{G.hora3=23*60;}"); await pg.wait_for_timeout(500); print('vila noite', await pg.evaluate("()=>AU.curName"))
    await pg.evaluate("()=>{G.hora3=10*60; UI.stack.length=0; window._a=arena3({inimigos:['cacador','cao'],seed:3,bioma:'clareira'});}")
    await pg.wait_for_timeout(800); print('luta', await pg.evaluate("()=>AU.curName"))
    await pg.evaluate("()=>{UI.stack.length=0; for(const e of AR.u) if(e.lado==='e') e.hp=0; checarFim();}")
    for i in range(25): await pg.wait_for_timeout(250); await pg.keyboard.press('KeyZ')
    print('depois', await pg.evaluate("()=>[AU.curName, V.scene]"))
    await pg.evaluate("()=>{UI.stack.length=0; window._b=arena3({inimigos:['leviata'],seed:3,bioma:'clareira'});}")
    await pg.wait_for_timeout(800); print('chefe', await pg.evaluate("()=>AU.curName"))
    print(await pg.evaluate("()=>Object.keys(TRACKS).filter(k=>k.endsWith('3')).map(k=>{try{const c=compile(TRACKS[k]);return k+':'+c.ev.length}catch(e){return k+':ERRO '+e.message}})"))
    print(errs[:3]); await b.close()
asyncio.run(main())
