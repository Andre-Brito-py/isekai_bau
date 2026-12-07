import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':960,'height':480})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}")
    await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(400); await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(600)
    await pg.evaluate("""()=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,t3:1,tutTensao3:1,tutDomador3:1,d20Primeiro3:1};UI.stack.length=0;
      G.criaturas=[{id:'javali',nome:'Javali-de-Espinho',lv:6,xp:2,humor:3},{id:'sapo',nome:'Sapo-Bálsamo',lv:4,xp:0},{id:'ponteiro',nome:'Ponteiro',lv:5,xp:1,batizado:'Tic'},{id:'mariposa',nome:'Mariposa-do-Sono',lv:2,xp:0,ferido:true}];
      void arena3({inimigos:['engrenagem','cuco','ponteiro'],bioma:'pedreira',relogio:true,hora:12*60,seed:9});V.fade=0;}""")
    for _ in range(40):
      v=await pg.evaluate("()=>AR&&AR.vez&&AR.vez.id"); 
      if v=='bau' and await pg.evaluate("()=>UI.stack.length>0"): break
      await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(300)
    await pg.locator('#screen').screenshot(path='d_1.png')
    await pg.evaluate("()=>{UI.stack.length=0; const u=AR.vez; window._p=(async()=>{u.ap=6; await soltar(u,u.x+1,u.y);})();}"); await pg.wait_for_timeout(700)
    await pg.locator('#screen').screenshot(path='d_2.png')
    await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(1500)
    await pg.evaluate("()=>{const u=AR.vez; void soltar(u,u.x,u.y+1, criaturasLivres3().find(c=>c.batizado));}"); await pg.wait_for_timeout(1500)
    await pg.evaluate("()=>{UI.stack.length=0; void menuVez3b(AR.vez);}"); await pg.wait_for_timeout(500)
    # abrir técnicas do baú (sincronia)
    n=await pg.evaluate("()=>{const w=UI.stack[UI.stack.length-1];return w.o? w.o.items.findIndex(i=>i.k==='tec'): (w.items||[]).findIndex(i=>i.k==='tec')}")
    print('idx tec', n)
    for _ in range(max(0,n)): await pg.keyboard.press('ArrowDown'); await pg.wait_for_timeout(120)
    await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(600); await pg.locator('#screen').screenshot(path='d_3.png')
    await pg.keyboard.press('KeyX'); await pg.wait_for_timeout(300)
    await pg.evaluate("()=>{UI.stack.length=0; const inv=AR.u.find(u=>u.cria&&u.cria.batizado); inv.ap=6; void menuVez3b(inv);}"); await pg.wait_for_timeout(500)
    n=await pg.evaluate("()=>{const w=UI.stack[UI.stack.length-1];return (w.o||w).items.findIndex(i=>i.k==='tec')}")
    for _ in range(max(0,n)): await pg.keyboard.press('ArrowDown'); await pg.wait_for_timeout(120)
    await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(600); await pg.locator('#screen').screenshot(path='d_4.png')
    print(errs[:5], await pg.evaluate("()=>[tecsDe3(AR.u.find(u=>u.id==='bau')).filter(k=>TEC3[k].sinc), emCampo3().map(u=>u.nome+':'+u.hp+'/'+u.mhp+':'+u.atkF)]"))
    await b.close()
asyncio.run(main())
