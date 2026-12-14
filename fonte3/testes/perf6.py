import asyncio
from playwright.async_api import async_playwright
from drag18b import SETUP
from perf5 import prof_step
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':844,'height':390})
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.evaluate(SETUP)
    await pg.evaluate("()=>{Object.assign(G.flags,{onibus5:1,ruas31:1,dragFase18:4,casaBau6:1,coreto19:1,lore19:1,oficina6:1,lampioes5:1,avisoForm9b:1});G.flags.ofic6={feitos:{lente:1,roda:1}};V.fade=0;void vilaMapa3();}")
    await pg.wait_for_timeout(3000)
    cdp=await pg.context.new_cdp_session(pg)
    await cdp.send('Emulation.setCPUThrottlingRate',{'rate':4})
    await pg.evaluate("()=>{window.TT=[];const _t=tick;tick=function(){const a=performance.now();_t();TT.push(performance.now()-a);};}")
    await prof_step(pg,cdp,'vmConstruir',"()=>{vmConstruir();}",8)
    await b.close()
asyncio.run(main())
