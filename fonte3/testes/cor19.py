import asyncio, sys
from playwright.async_api import async_playwright
from drag18b import SETUP
async def run(vw):
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':vw[0],'height':vw[1]})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+(e.stack or '')[:300])); pg.on('console', lambda m: errs.append('C:'+m.text[:300]) if m.type=='error' else None)
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.evaluate(SETUP); await pg.evaluate("()=>{G.flags.onibus5=1;G.flags.ruas31=1;G.flags.dragFase18=4;G.flags.casaBau6=1;G.flags.faseVila3=2;G.her2.base={valdirHumano:true,marlene:'conosco'};V.fade=1;void vilaMapa3();}")
    n=0
    for i in range(70):
      await pg.wait_for_timeout(300)
      if i in (14,20,30): await pg.locator('#screen').screenshot(path=f'c19_{vw[0]}_{n}.png'); n+=1
      await pg.keyboard.press('KeyZ')
    await pg.wait_for_timeout(1500)
    print(vw,'coreto',await pg.evaluate("()=>[G.flags.coreto19, VMG.objs.some(o=>o.k==='coreto19'), VM.npcs.filter(n=>n.k.endsWith('19')).map(n=>[n.k,Math.round(n.x/16),Math.round(n.y/16),n.sumiu])]"), errs[:3])
    # andar até o coreto e olhar
    await pg.evaluate("()=>{VM.px=39*16+8;VM.py=15*16+4;VM.dir=[0,-1];}"); await pg.wait_for_timeout(800)
    await pg.locator('#screen').screenshot(path=f'c19_{vw[0]}_praca.png')
    # baile
    await pg.evaluate("()=>{void baile19();}")
    for i in range(10): await pg.wait_for_timeout(300); await pg.keyboard.press('KeyZ')
    # casa por dentro
    await pg.evaluate("()=>{UI.stack.length=0;G.hora3=Math.floor(G.hora3/1440)*1440+21*60;}"); await pg.wait_for_timeout(1500); await pg.evaluate("()=>{VM.acao={tipo:'obj',o:VMG.objs.find(q=>q.k==='barracao')};}")
    for i in range(6): await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ')
    await pg.wait_for_timeout(1000); print(await pg.evaluate("()=>[V.scene,V.fade,CID12.ativo,UI.stack.map(w=>Object.keys(w).join('|')+':'+(w.title||w.txt||w.text||'').toString().slice(0,60)), CID12.d&&CID12.d.nm, G.flags.casaDentro6, G.flags.casaAndavel19]")); await pg.locator('#screen').screenshot(path=f'c19_{vw[0]}_casa.png')
    await pg.evaluate("()=>{if(CID12.P){CID12.P.y=6*16;CID12.P.x=24*16;}}"); await pg.wait_for_timeout(800); await pg.locator('#screen').screenshot(path=f'c19_{vw[0]}_casa2.png')
    print(vw, errs[:4]); await b.close()
async def main():
  for vw in [(1280,580),(844,390),(390,844)][:int(sys.argv[1])]: await run(vw)
asyncio.run(main())
