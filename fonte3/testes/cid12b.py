import asyncio, sys
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1280,'height':580})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+(e.stack or '')[:300]))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.evaluate("()=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,t3:1,c2Fim3:1,c3Init3:1,tutCidade12:1,c6Santa:1,c6Martelo:1};G.hora3=11*60;UI.stack.length=0;V.fade=0;}")
    shots=[('baixo','auren',[20,10]),('baixo','auren',[34,12]),('avenida','auren',[26,8]),('avenida','auren',[10,16]),('salgema','salgema',[8,9]),('salgema','salgema',[33,10]),('forja','forja',[20,9]),('forja','forja',[8,18]),('ninho','ninho',[18,7]),('ninho','ninho',[28,14])]
    for i,(m,g,(x,y)) in enumerate(shots):
      await pg.evaluate("([m,g,x,y])=>{UI.stack.length=0;CID12.ativo=false;CID12.ult[g]=m;CID12.pos[m]=[x*16+8,y*16+14];window._r=null;cidade12(g,[{k:'volta',label:'v'}]).then(r=>window._r=r);}",[m,g,x,y])
      await pg.wait_for_timeout(700); await pg.locator('#screen').screenshot(path=f'c12m_{i}.png')
      await pg.evaluate("()=>{}")
    print(errs[:3]); await b.close()
asyncio.run(main())
