import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1280,'height':580})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+(e.stack or '')[:300])); pg.on('console', lambda m: errs.append('C:'+m.text[:200]) if m.type=='error' else None)
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.evaluate("()=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,t3:1,tutTensao3:1,tutNoite3:1,tutQuebra3:1,tutPrep3:1,d20Primeiro3:1,tutCosta6:1};UI.stack.length=0;vila3(); void arena3({inimigos:['capanga','capanga','cao','javali'],bioma:'campo',seed:3,hora:12*60});}")
    for k in range(6): await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ')
    r=await pg.evaluate("""async()=>{UI.stack.length=0;const u=AR.u.find(x=>x.id==='bau');u.mp=999;const out=[];
      for(const f of ['dardo','coro','onda','corrente','ancora','chave','veu']){const es=AR.u.filter(x=>x.lado==='e'&&x.hp>0);for(const e of es){e.hp=e.mhp=99999;}
        const e=es[0]; let x=e.x,y=e.y; if(f==='coro'){x=u.x;y=u.y; es[1].x=u.x+1; es[1].y=u.y;} if(f==='onda'){es[2].x=u.x+1;es[2].y=u.y;x=u.x+1;y=u.y;} if(f==='veu'){const l=AR.u.find(q=>q.id==='lume');l.snap15={hp:l.mhp,x:l.x,y:l.y,st:{}};l.hp=10;x=l.x;y=l.y;}
        const ap0=u.ap; await lancarPagina3(u,{e1:'ambar',e2:'vao',f,t:'m'},x,y,1,true);
        out.push(f+': '+es.map(q=>q.id+'['+Object.keys(q.st).filter(k=>q.st[k]&&['parado','lento','enraizado'].includes(k)).join('/')+']').join(' ')+(f==='corrente'?' ap+'+(u.ap-ap0):'')+(f==='veu'?' lume hp '+AR.u.find(q=>q.id==='lume').hp:''));}
      return out.join(' | ')+' || nome:'+nomeFus8({e1:'vao',e2:'ambar',f:'coro'})}""")
    print(r)
    await pg.evaluate("()=>{const u=AR.u.find(x=>x.id==='bau');void lancarPagina3(u,{e1:'ambar',e2:'vao',f:'coro',t:'g'},u.x,u.y,1,true);}")
    for j in range(8):
      await pg.wait_for_timeout(300); await pg.locator('#screen').screenshot(path=f'tp_{j}.png')
    # turno: o parado perde a vez?
    print(errs[:3]); await b.close()
asyncio.run(main())
