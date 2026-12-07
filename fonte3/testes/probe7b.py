import asyncio, sys
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1040,'height':480})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}")
    await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(400); await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(600)
    await pg.evaluate("""()=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,t3:1,c2Init3:1,c2Nome3:1,c2Exp3:3,c2Estudo3:1,c2Ataque3:1,c2Ovo3:1,c2Fim3:1,c2FimCard3:1,c3Init3:1,c3Ovo3:1,c3Tiago3:1,c3Fim3:1,c4Fim3:1,c5Init3:1,c5Batizar3:1,c5Fim3:1,c5Amp3:1,faseVila3:2,nomeAmp3:'Horácio',lampioes5:1,bancada5:1};
      if(!G.grupo3.find(m=>m.id==='tiago')) entraTiago3&&entraTiago3(); nasceFilhote3('Tição');G.flags.filhote3=1; UI.stack.length=0;G.hora3=10*60;
      vila3().nome='Vale do Baú';vila3().pred={fogueira:1,palicada:1,torre:1,forja:1,ninho:1,relogio:1};V.fade=0;sede3().catch(e=>{window._e=String(e.stack)});}""")
    await pg.wait_for_timeout(1500); await pg.locator('#screen').screenshot(path='v_1.png'); print("E1", errs, await pg.evaluate("()=>[V.scene, !!VM.npcs, UI.stack.length, window._e||'', typeof sede3, sede3===vilaMapa3]"))
    await pg.keyboard.down('ArrowRight'); await pg.wait_for_timeout(2500); await pg.keyboard.up('ArrowRight')
    await pg.keyboard.down('ArrowUp'); await pg.wait_for_timeout(1200); await pg.keyboard.up('ArrowUp')
    await pg.wait_for_timeout(300); await pg.locator('#screen').screenshot(path='v_2.png')
    await pg.evaluate("()=>{G.hora3=8*60;VM.px=36*16;VM.py=12*16;}"); await pg.wait_for_timeout(6000); await pg.locator('#screen').screenshot(path='v_2b.png')
    await pg.evaluate("()=>{G.hora3=14*60;VM.px=16*16;VM.py=19*16;}"); await pg.wait_for_timeout(8000); await pg.locator('#screen').screenshot(path='v_2c.png')
    await pg.evaluate("()=>{G.hora3=20*60+30;VM.px=22*16;VM.py=19*16;}"); await pg.wait_for_timeout(8000); await pg.locator('#screen').screenshot(path='v_3.png')
    await pg.evaluate("()=>{G.hora3=23*60;VM.px=22*16+8;VM.py=21*16;}"); await pg.wait_for_timeout(5000); await pg.locator('#screen').screenshot(path='v_4.png')
    # falar com alguém: ir até o quadro
    await pg.evaluate("()=>{G.hora3=11*60;VM.px=25*16+8;VM.py=14*16+2;VM.dir=[0,-1];}"); await pg.wait_for_timeout(500); await pg.locator('#screen').screenshot(path='v_5.png')
    await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(900); await pg.locator('#screen').screenshot(path='v_6.png')
    for _ in range(4): await pg.keyboard.press('KeyX'); await pg.wait_for_timeout(300)
    await pg.keyboard.press('KeyX'); await pg.wait_for_timeout(800); await pg.locator('#screen').screenshot(path='v_7.png')
    print(errs[:5], await pg.evaluate("()=>[VM.px,VM.py,VM.npcs.map(n=>n.k+':'+Math.round(n.x/16)+','+Math.round(n.y/16)+(n.sumiu?'S':'')).join(' ')]")); await b.close()
asyncio.run(main())
