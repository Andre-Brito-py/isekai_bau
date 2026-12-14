import asyncio
from playwright.async_api import async_playwright
from drag18b import SETUP
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':844,'height':390})
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.evaluate(SETUP)
    await pg.evaluate("()=>{Object.assign(G.flags,{onibus5:1,ruas31:1,dragFase18:4,casaBau6:1,coreto19:1,lore19:1,oficina6:1,avisoForm9b:1});V.fade=0;void vilaMapa3();}")
    st="()=>{const n=o=>o?Object.keys(o).length:0;let canv=0;for(const k in A3) if(A3[k]&&A3[k].width) canv+=A3[k].width*A3[k].height;return {A3:n(A3),px:Math.round(canv/1e6*10)/10, M:typeof MEMO3!=='undefined'?n(MEMO3):-1, heap:Math.round(performance.memory.usedJSHeapSize/1e6), tufo:TUFO19.size}}"
    for i in range(6):
      await pg.wait_for_timeout(5000); print('vale',i,await pg.evaluate(st))
    await pg.evaluate("()=>{UI.stack.length=0;V.fade=0;void arena3({inimigos:['batedor17','escriba17','cantora17','vespa17'],bioma:'clareira',seed:31,hora:11*60,vidro:true});}")
    for i in range(4):
      await pg.wait_for_timeout(5000); print('arena',i,await pg.evaluate(st))
    await b.close()
asyncio.run(main())
