import asyncio, sys
from playwright.async_api import async_playwright
from c10flow import SETUP
async def main():
  vw=[(1280,580),(844,390),(390,844)][int(sys.argv[1])]
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':vw[0],'height':vw[1]})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+(e.stack or '')[:300]))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.evaluate(SETUP)
    await pg.evaluate("()=>{Object.assign(G.flags,{c5Fim3:1,c5Amp3:1,sinoFim11:1,nomeSino11:'Badaró',c3Fim3:1,c3Init3:1});G.cobres3=500;UI.stack.length=0;V.fade=1;window.DN=false;(async()=>{for(let i=0;i<8&&!G.flags.c26Ordem;i++){ await descansar3(); }})().then(()=>DN=true).catch(e=>DN='ERR '+e.message+e.stack)}")
    n=0
    for i in range(2500):
      await pg.wait_for_timeout(110)
      if await pg.evaluate("()=>DN"): break
      if len(sys.argv)>2 and i%40==0: await pg.screenshot(path=f'p26_{vw[0]}_{n:02d}.png'); n+=1
      await pg.keyboard.press('KeyZ')
    print(await pg.evaluate("()=>[DN,G.flags.c26Dois,G.flags.c26Resp,G.flags.c26Emb,G.flags.c26Cofre,G.flags.c26Mapa,G.flags.c26Ordem,peso26(),titulo26(),JSON.stringify(rel6()),ARLOG.join(' / ')]"))
    print(errs[:3]); await b.close()
asyncio.run(main())
