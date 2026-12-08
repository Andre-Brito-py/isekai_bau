import asyncio
from playwright.async_api import async_playwright
SETUP="""()=>{aplicarHer2(HER2_PADRAO);G.her2.evoLume='%s';G.flags={c1Fim3:1,t3:1,c2Init3:1,c2Fim3:1,c2FimCard3:1,c3Init3:1,c3Fim3:1,c4Fim3:1,c5Fim3:1,c5Amp3:1,faseVila3:2,avisoDom3:1,lampioes5:1,onibus5:1,ruas31:1,c4Rachou3:1,c4Chegou3:1,c4Nasceu3:1,c5Batizar3:1,c5Lobo3:1,c5Almirante3:1,favor4:5};
 vila3().nome='Vale do Baú'; vila3().pred={fogueira:1,palicada:1,forja:1,ninho:1,relogio:1,torre:1}; UI.stack.length=0;G.hora3=8*60+30;V.fade=0;G.humano3=false;void sede3();}"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':960,'height':480})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}")
    await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(400); await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(600)
    await pg.evaluate(SETUP % 'lareira'); await pg.wait_for_timeout(1500)
    # idle bau on map (day + night)
    await pg.evaluate("()=>{VM.px=22*16;VM.py=14*16;VM.dir=[0,1];}"); await pg.wait_for_timeout(1500); await pg.locator('#screen').screenshot(path='c6_idle.png')
    # cutscene
    await pg.evaluate("()=>{const h=HIST_EXTRA3.map(f=>f()).find(x=>x&&x.nm.startsWith('Um pano'));window._h=!!h; if(h) void h.run();}")
    print('hist', await pg.evaluate('()=>window._h'))
    for i in range(40):
      pass
    for i in range(40):
      await pg.wait_for_timeout(700)
      if i in (2,12,20,30): await pg.locator('#screen').screenshot(path=f'c6_cut{i}.png')
      await pg.keyboard.press('KeyZ')
    await pg.locator('#screen').screenshot(path='c6_dentro1.png')
    for i in range(12): await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(500)
    print('flag', await pg.evaluate('()=>G.flags.casaBau6'), 'scene', await pg.evaluate('()=>V.scene'))
    # exterior day and night
    await pg.evaluate("()=>{UI.stack.length=0;V.fade=0;void sede3();}"); await pg.wait_for_timeout(1200)
    await pg.evaluate("()=>{VM.px=22*16;VM.py=13*16;G.hora3=Math.floor(G.hora3/1440)*1440+10*60;}"); await pg.wait_for_timeout(1500); await pg.locator('#screen').screenshot(path='c6_ext_dia.png')
    await pg.evaluate("()=>{G.hora3=Math.floor(G.hora3/1440)*1440+21*60;}"); await pg.wait_for_timeout(2500); await pg.locator('#screen').screenshot(path='c6_ext_noite.png')
    # interior at night with lume
    await pg.evaluate("()=>{const o=VMG.objs.find(q=>q.casaBau); void vmUsar(o);}"); await pg.wait_for_timeout(2500); await pg.locator('#screen').screenshot(path='c6_int_noite.png')
    for i in range(3): await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(500)
    await pg.locator('#screen').screenshot(path='c6_int_menu.png')
    await pg.keyboard.press('ArrowDown'); await pg.wait_for_timeout(200); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(1500); await pg.locator('#screen').screenshot(path='c6_lume_fala.png')
    print(errs[:5])
    await b.close()
asyncio.run(main())
