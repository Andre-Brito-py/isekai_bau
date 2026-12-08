import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1280,'height':580})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+' '+(e.stack or '')[:300]))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}")
    await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(400); await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(600)
    # VILA: falar com um morador que está andando
    await pg.evaluate("()=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,t3:1,c2Init3:1,c2Nome3:1,c2Exp3:1,c3Fim3:1};G.hora3=10*60;vila3().nome='Vale do Baú';vila3().pred.fogueira=true;UI.stack.length=0;V.fade=0;void sede3();}")
    await pg.wait_for_timeout(2500)
    r=await pg.evaluate("""()=>{ const n=VM.npcs.find(q=>q.k!=='galinha'&&q.k!=='filhote'&&!q.sumiu); if(!n) return 'sem npc';
      n.cam=vmCaminho(Math.floor(n.x/16),Math.floor(n.y/16),Math.floor(n.x/16)+4,Math.floor(n.y/16)); VM.px=n.x-14; VM.py=n.y; VM.dir=[1,0];
      window._n=n; VM.acao={tipo:'npc',n}; return n.k+' cam '+n.cam.length; }""")
    print(r)
    await pg.wait_for_timeout(900)
    a=await pg.evaluate("()=>[_n.x,_n.anda,_n.dir.join(),_n.conversa6]")
    await pg.locator('#screen').screenshot(path='a7_fala.png')
    await pg.wait_for_timeout(1200)
    b2=await pg.evaluate("()=>[_n.x,_n.anda,_n.dir.join()]")
    print('durante', a, b2)
    for i in range(10): await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(250)
    await pg.wait_for_timeout(2500)
    print('depois', await pg.evaluate("()=>[_n.x,_n.anda,_n.conversa6,_n.pausa6,UI.stack.length]"))
    # LUTA: menu da Lume (sem âmbar/avaliar) e do baú (com), ações à vista
    await pg.evaluate("()=>{G.flags={t3:1,tutTensao3:1,tutNoite3:1,tutQuebra3:1,tutPrep3:1,d20Primeiro3:1,tutTiago3:1,tutArena3:1};UI.stack.length=0; arena3({inimigos:['cacador','cao'],seed:3,bioma:'clareira'});}")
    await pg.wait_for_timeout(1200)
    await pg.evaluate("()=>{UI.stack.length=0; const l=AR.u.find(u=>u.id==='lume'); AR.vez=l; l.ap=4; window._m=menuVez3b(l);}")
    await pg.wait_for_timeout(300); await pg.keyboard.press('ArrowDown'); await pg.wait_for_timeout(300)
    await pg.locator('#screen').screenshot(path='a7_lume.png')
    print('lume', await pg.evaluate("()=>UI.stack[UI.stack.length-1].o.items.map(i=>i.k)"))
    await pg.evaluate("()=>{UI.stack.length=0; const l=AR.u.find(u=>u.id==='bau'); AR.vez=l; window._m=menuVez3b(l);}")
    await pg.wait_for_timeout(300)
    print('bau', await pg.evaluate("()=>UI.stack[UI.stack.length-1].o.items.map(i=>i.k)"))
    await pg.locator('#screen').screenshot(path='a7_bau.png')
    print(errs[:4]); await b.close()
asyncio.run(main())
