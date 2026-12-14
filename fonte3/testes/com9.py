import asyncio, sys
from playwright.async_api import async_playwright
from c7flow import SETUP
PRE = """()=>{V.fade=0;Object.assign(G.flags,{c7Fim:1,cidade8:1,faseVila3:3,c6Santa:1,c6Martelo:1,c6Vidro:1,c8Soldados:'todos',oficina6:1,ofic6:{feitos:{lente:1,roda:1,engrenagem:1,buzina:1,radio:1,bateria:1,letreiro:1,estrada:1},atual:null}}); G.cobres3=1000;}"""
async def run(vw):
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':vw[0],'height':vw[1]})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+(e.stack or '')[:300]))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.evaluate(SETUP); await pg.evaluate(PRE)
    # intro
    await pg.evaluate("()=>{window.D9=false;cenaBalcao9().then(()=>D9=true)}")
    for i in range(80):
      if await pg.evaluate("()=>D9"): break
      await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(150)
    # simulate 3 days of production
    r = await pg.evaluate("()=>{const C=COM9();C.dia=dia5()-3;const n=passaDias9();return [n,JSON.stringify(C.est), ORD6.join(',')]}")
    print(vw, r)
    await pg.evaluate("()=>{V.fade=0;cena3(t=>bgCidade8(t,'manha'),[]);window.D9=false;telaComercio9().then(()=>D9=true)}"); await pg.wait_for_timeout(700)
    await pg.screenshot(path=f'com_{vw[0]}_0.png')
    # Mandar carroça (down 1, Z)
    await pg.keyboard.press('ArrowDown'); await pg.wait_for_timeout(120); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(500)
    await pg.screenshot(path=f'com_{vw[0]}_1.png')
    await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(500)   # Auren
    await pg.screenshot(path=f'com_{vw[0]}_2.png')
    for _ in range(9): await pg.keyboard.press('ArrowUp'); await pg.wait_for_timeout(60)   # go to "Partir" (wrap)
    await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(600)
    for i in range(30):
      await pg.screenshot(path=f'com_{vw[0]}_f{i%3}.png') if i in (2,8,14) else None
      await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(200)
    print(await pg.evaluate("()=>JSON.stringify(COM9().car)+' cob '+G.cobres3"))
    # prices screen
    await pg.evaluate("()=>{UI.stack.length=0;telaPrecos9()}"); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400)
    await pg.screenshot(path=f'com_{vw[0]}_3.png')
    await pg.evaluate("()=>{UI.stack.length=0;telaInvest9()}"); await pg.wait_for_timeout(500)
    await pg.screenshot(path=f'com_{vw[0]}_4.png')
    # return caravans
    r=await pg.evaluate("async()=>{UI.stack.length=0;const C=COM9();for(const c of C.car)c.fim=dia5();const L=[];await voltaCarrocas9(L);return L.join(' | ')+' cob '+G.cobres3}")
    print(r); print('errs', errs[:4]); await b.close()
async def main():
  sizes=[(1280,580),(844,390),(390,844)]
  for x in sys.argv[1].split(','): await run(sizes[int(x)])
asyncio.run(main())
