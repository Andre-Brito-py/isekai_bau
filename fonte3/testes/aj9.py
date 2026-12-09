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
    print(await pg.evaluate("()=>{UI.stack.length=0; const r=AR.u.find(q=>q.id==='rita'); dano(r, r.hp+5,'#fff'); dano(r, r.hp+5,'#fff'); return [r.x,r.y,r.hp]}"))
    await pg.wait_for_timeout(1500); await shot(pg,'aj9_caido.png')
    # forma humana: menu e técnicas
    print(await pg.evaluate("""()=>{const u=AR.u.find(q=>q.id==='bau'); u.humano=true; G.humano3=true; u.ap=6; G.criaturas=G.criaturas||[];
      return [tecsDe3(u).map(k=>TEC3[k].nm), armaDe(u).nm, armaDe(u).pow]}"""))
    await pg.evaluate("()=>{UI.stack.length=0; const u=AR.u.find(q=>q.id==='bau'); AR.vez=u; void menuVez3(u);}")
    await pg.wait_for_timeout(500); await shot(pg,'aj9_menuH.png')
    print(await pg.evaluate("()=>UI.top().o.items.map(i=>i.label+(i.disabled?'(x)':''))"))
    # tesouro em humano
    print(await pg.evaluate("""async()=>{UI.stack.length=0; const u=AR.u.find(q=>q.id==='bau'); u.ap=9; AR.acao6={d:15}; await TEC3.tesouro6.run(u); return [u.armaT6.nm,u.armaT6.pow,u.armaT6.base9,armaDe(u).nm, u.armaT6.ate-AR.rodada]}"""))
    # pena a 2 casas
    print(await pg.evaluate("""async()=>{UI.stack.length=0; const u=AR.u.find(q=>q.id==='bau'), r=AR.u.find(q=>q.id==='rita'); u.x=r.x+2; u.y=r.y; u.ap=6; itens3().pluma=1; void menuItens3(u); return ad(u,r)}"""))
    await pg.wait_for_timeout(300); print(await pg.evaluate("()=>[UI.top().o.items.map(i=>i.label), UI.top().idx]")); await pg.keyboard.press('ArrowDown'); await pg.keyboard.press('ArrowDown'); await pg.wait_for_timeout(200)
    await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await shot(pg,'aj9_pena.png')
    print(await pg.evaluate("()=>[AR.cur&&AR.cur.x, AR.cur&&AR.cur.y, AR.modo, AR.u.filter(o=>o.hp<=0).map(o=>o.id+o.x+','+o.y), AR.marca.ok(8,9), AR.marca.ok.toString().slice(0,150), !!caidoEm3(8,9)]"))
    r=await pg.evaluate("()=>{const r=AR.u.find(q=>q.id==='rita'); return [r.x,r.y]}")
    # move cursor to rita
    await pg.evaluate(f"()=>{{AR.cur.x={r[0]};AR.cur.y={r[1]};}}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    print(await pg.evaluate("()=>{const r=AR.u.find(q=>q.id==='rita'); return [r.hp,r.x,r.y,itens3().pluma]}"))
    print(errs[:4]); await b.close()
asyncio.run(main())
