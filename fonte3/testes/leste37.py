import asyncio,json
from c30flow import SETUP
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':844,'height':390})
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.evaluate(SETUP)
    r=await pg.evaluate("""()=>{const F=G.flags;Object.assign(F,{c7Fim:true,c8Fim:true,cidade8:true,faseVila3:3,oficina6:true,onibus5:true,ruas31:true,com9Intro:true,lampioes5:true,bancada5:true});
      const V=vila3();V.pred=V.pred||{};for(const k of ['fogueira','palicada','torre','forja','ninho','relogio','horta','coreto','viveiro'])V.pred[k]=1;
      try{G.onibus3=G.onibus3||{};}catch(e){}
      vmConstruir(); VM.npcs=null; return {W:VMW,H:VMH,objs:VMG.objs.filter(o=>o.k!=='estaca').map(o=>[o.k,o.x,o.y,o.w,o.h])};}""")
    print(json.dumps(r))
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m: errs.append(m.text[:200]) if m.type=='error' else None)
    await pg.evaluate("()=>{V.fade=0;window.SE=sede3();}")
    for i in range(40):
      await pg.wait_for_timeout(200)
      if await pg.evaluate("()=>UI.stack.length"): await pg.keyboard.press('KeyZ')
    for n,(x,y) in enumerate([(48,14),(56,14),(64,14),(70,10),(64,21),(70,22)]):
      await pg.evaluate("(p)=>{VM.px=p[0]*16+8;VM.py=p[1]*16+8;}",[x,y]); await pg.wait_for_timeout(500)
      await pg.locator('#screen').screenshot(path=f'leste_{n}.png')
    print(errs[:3])
    await b.close()
asyncio.run(main())
