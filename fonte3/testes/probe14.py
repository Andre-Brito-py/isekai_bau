import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':960,'height':480})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}")
    await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(400); await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(600)
    await pg.evaluate("""()=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,t3:1,c2Init3:1,c2Fim3:1,c2FimCard3:1,c3Init3:1,c3Fim3:1,c4Fim3:1,c5Fim3:1,c5Amp3:1,faseVila3:2,avisoDom3:1,lampioes5:1,onibus5:1,ruas31:1,c4Rachou3:1,c4Chegou3:1,c5Batizar3:1,c5Lobo3:1};
      vila3().nome='Vale do Baú'; vila3().pred={fogueira:1,palicada:1,forja:1,ninho:1,relogio:1,torre:1}; UI.stack.length=0;G.hora3=7*60+30;V.fade=0;void sede3();}""")
    await pg.wait_for_timeout(1500)
    await pg.evaluate('()=>{window._ft=0;let n=0,t0=performance.now();(function f(){n++; if(performance.now()-t0<3000) requestAnimationFrame(f); else window._ft=n/3;})();}')
    for i,(x,y,h) in enumerate([(30,8,9),(33,14,10),(36,20,11),(10,6,12),(28,12,14.5),(30,10,22)]):
      await pg.evaluate(f"()=>{{VM.px={x}*16;VM.py={y}*16;G.hora3=Math.floor({h}*60);}}"); await pg.wait_for_timeout(2500); await pg.locator('#screen').screenshot(path=f'h_{i}.png')
    print(errs[:4], 'fps', await pg.evaluate('()=>window._ft'))
    await pg.evaluate('()=>{let d=Math.floor(G.hora3/1440); while(d%5!==2) d++; G.hora3=d*1440+14*60; VM.px=22*16;VM.py=17*16;}'); await pg.wait_for_timeout(2500); await pg.locator('#screen').screenshot(path='h_chuva.png')
    await pg.evaluate('()=>{VIDA6.rajada={t:0,dur:400,f:1.6};}'); await pg.wait_for_timeout(1200); await pg.locator('#screen').screenshot(path='h_vento.png')
    await b.close()
asyncio.run(main())
