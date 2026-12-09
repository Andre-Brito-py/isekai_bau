import asyncio, sys
from playwright.async_api import async_playwright
ELS = sys.argv[1].split(',')
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1280,'height':580}); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+(e.stack or '')[:300])); pg.on('console', lambda m: errs.append(m.text) if m.type=='error' else None)
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}")
    await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(400); await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(600)
    await pg.evaluate("()=>{aplicarHer2(HER2_PADRAO);G.flags={t3:1,tutTensao3:1,tutNoite3:1,tutQuebra3:1,tutPrep3:1,d20Primeiro3:1,tutTiago3:1,tutArena3:1};UI.stack.length=0;}")
    for el in ELS:
      e1,f,t,m = (el.split(':')+['dardo','g',''])[:4] if ':' in el else (el,'dardo','g','')
      await pg.evaluate("()=>{UI.stack.length=0; arena3({inimigos:['cacador','cao','javali'],seed:5,bioma:'bosque'});}")
      await pg.wait_for_timeout(900)
      await pg.evaluate("""([e1,f,t,m])=>{UI.stack.length=0; const u=AR.u.find(q=>q.id==='bau'); const e=AR.u.find(q=>q.lado==='e');
        // plantar árvores e pedras perto do alvo
        for (const [dx,dy,tt] of [[1,0,'arvore'],[-1,1,'pedra'],[0,-1,'arvore'],[1,1,'arvore'],[-1,-1,'pedra'],[2,0,'arvore']]) { const a=e.x+dx,b=e.y+dy; if (dentro(a,b)&&!unidadeEm(a,b)) AR.m[b][a].t=tt; }
        u.ap=9; u.mp=999; AR.vez=u; window._pp = lancarPagina3(u,{e1,f,t,m:m||null},e.x,e.y,1,false); }""", [e1,f,t,m])
      for k,ms in enumerate([500,700,700,900]):
        await pg.wait_for_timeout(ms); await pg.locator('#screen').screenshot(path='mg_'+e1+'_'+f+'_'+str(k)+'.png')
      await pg.wait_for_timeout(2500)
      await pg.evaluate("()=>{UI.stack.length=0; AR&&AR.res&&AR.res('win'); AR=null;}")
      await pg.wait_for_timeout(300)
    print(errs[:4]); await b.close()
asyncio.run(main())
