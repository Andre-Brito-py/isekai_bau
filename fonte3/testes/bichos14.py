import asyncio, base64
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1280,'height':580})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+(e.stack or '')[:300]))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.evaluate("()=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,t3:1,tutTensao3:1,tutNoite3:1,tutQuebra3:1,tutPrep3:1,d20Primeiro3:1,tutCosta6:1,tutEngolir3:1,tutDomador3:1};UI.stack.length=0;vila3(); void arena3({inimigos:['ourico','corvo','lagarto','morcego','raposa','besouro'],bioma:'clareira',seed:5,hora:12*60});}")
    for k in range(6): await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ')
    await pg.evaluate("()=>{UI.stack.length=0}"); await pg.wait_for_timeout(400)
    await pg.locator('#screen').screenshot(path='bichos14_bat.png')
    r=await pg.evaluate("""async()=>{const out=[];const u=AR.u.find(x=>x.id==='bau');const tecs=Object.entries(TEC3).filter(([k,t])=>['ourico','corvo','lagarto','morcego','raposa','besouro','gaivotaSal','caranguejoSal','brasaFria','foleFrio','golemEscoria'].includes(t.quem));
      for(const [k,t] of tecs){ const e=AR.u.find(x=>x.lado==='e'&&x.hp>0); const me=Object.assign(Object.create(Object.getPrototypeOf(u)),u); try{ if(t.alvo==='ini') await t.run(u,e); else if(t.alvo==='ali') await t.run(u,u); else if(t.alvo==='casa') await t.run(u,e.x,e.y,t.area?t.area(u,e.x,e.y):[[e.x,e.y]]); else await t.run(u); out.push(k+':ok'); }catch(err){ out.push(k+':ERR '+err.message); } }
      for (const k of ['gaivotaSal','caranguejoSal','brasaFria','foleFrio','golemEscoria','ourico']) { const c=INIM3[k].manso(0); out.push(k+':manso '+(c&&c.width)); }
      return out.join(' | ')}""")
    print(r)
    print(errs[:3]); await b.close()
asyncio.run(main())
