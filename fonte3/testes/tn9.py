import asyncio
from playwright.async_api import async_playwright
async def shot(pg,n): await pg.locator('#screen').screenshot(path=n)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1280,'height':580})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+' '+(e.stack or '')[:300]))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}")
    await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(400); await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(600)
    await pg.evaluate("()=>{aplicarHer2(HER2_PADRAO);G.flags={t3:1,tutTensao3:1,tutNoite3:1,tutQuebra3:1,tutPrep3:1,d20Primeiro3:1,tutTiago3:1,tutArena3:1};UI.stack.length=0; window._p=arena3({inimigos:['cacador','cao','cao','besteiro'],seed:3,bioma:'clareira'});}")
    await pg.wait_for_timeout(1500)
    for i in range(10):
      await pg.wait_for_timeout(300)
      if await pg.evaluate("()=>!!(UI.top()&&UI.top().o&&UI.top().o.batalha6)"): break
      await pg.keyboard.press('KeyZ')
    print(await pg.evaluate("()=>{UI.stack.length=0; return AR.u.filter(u=>u.lado==='p').map(u=>u.id+' lv'+u.lv+': '+tecsDe3(u).filter(k=>NOVAS9.includes(k)).join(','))}"))
    print(await pg.evaluate("()=>{for(const u of AR.u) if(u.lado==='p') u.lv=56; return AR.u.filter(u=>u.lado==='p').map(u=>u.id+': '+tecsDe3(u).filter(k=>NOVAS9.includes(k)).map(k=>TEC3[k].nm).join(', '))}"))
    # usa cada técnica nova da Lume e da Rita direto
    print(await pg.evaluate("""async()=>{const out=[]; const L=AR.u.find(u=>u.id==='lume'), R=AR.u.find(u=>u.id==='rita'), e=AR.u.find(u=>u.lado==='e');
      for (const [u,k,o] of [[L,'refrao',L],[L,'velaAndarilha',R],[L,'luzDesmente',e],[R,'muralhaFarol',R],[R,'arremesso',e],[R,'ciranda',R],[R,'juramento',R],[L,'ultimaCantiga',L]]) { try { const h=e.hp; await TEC3[k].run(u,o); out.push(k+' ok '+(h-e.hp)); } catch(err){ out.push(k+' ERRO '+err.message); } }
      return out}"""))
    # vitória com subida de nível: lume 39 -> xp grande
    await pg.evaluate("()=>{UI.stack.length=0; const m=G.grupo3.find(m=>m.id==='lume'); m.lv=39; m.xp3=xpProx3(39)-1; for(const e of AR.u) if(e.lado==='e') e.hp=0; void vitoria3(AR);}")
    for i in range(6):
      await pg.wait_for_timeout(600); await shot(pg,f'tn9_{i}.png')
      await pg.keyboard.press('KeyZ')
    print(await pg.evaluate("()=>G.grupo3.map(m=>m.id+' '+m.lv)"))
    print(errs[:4]); await b.close()
asyncio.run(main())
