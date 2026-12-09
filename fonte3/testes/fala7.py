import asyncio, sys
VW,VH,PRE=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':VW,'height':VH})
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});}")
    await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(400); await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(600)
    await pg.evaluate("()=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,c5Fim3:1,c5Amp3:1,t3:1,c2Init3:1,c2Nome3:1,c2Exp3:1};G.hora3=10*60;vila3().nome='Vale do Baú';UI.stack.length=0;V.fade=0;void sede3();}")
    await pg.wait_for_timeout(2500)
    for quem in (sys.argv[4].split(',') if len(sys.argv)>4 else ['sis','lume','rita']):
      await pg.evaluate("q=>{UI.stack.length=0; say('[Uma coisa mudou no inventário vivo. Agora você segura até 3 criaturas em campo.]', q);}", quem)
      await pg.wait_for_timeout(2500); await pg.locator('#screen').screenshot(path=PRE+'_f_'+quem+'.png')
    print(await pg.evaluate("()=>{const w=UI.stack[UI.stack.length-1]; return [WHO.sis.bigP, WHO.lume.bigP, PT('moca').width, PT('moca').height]}"))
    await b.close()
asyncio.run(main())
