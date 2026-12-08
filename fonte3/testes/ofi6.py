import asyncio
from playwright.async_api import async_playwright
SETUP="""()=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,t3:1,c2Init3:1,c2Fim3:1,c2FimCard3:1,c3Init3:1,c3Fim3:1,c4Fim3:1,c5Fim3:1,c5Amp3:1,faseVila3:2,avisoDom3:1,lampioes5:1,onibus5:1,ruas31:1,c4Rachou3:1,c4Chegou3:1,c4Nasceu3:1,c5Batizar3:1,c5Lobo3:1,casaBau6:1,nomeAmp3:'Horácio'};
 vila3().nome='Vale do Baú'; vila3().pred={fogueira:1,palicada:1,forja:1,ninho:1,relogio:1,torre:1}; vila3().mat={madeira:99,pedra:99,ferro:99,couro:99}; UI.stack.length=0;G.hora3=8*60+30;V.fade=0;G.humano3=false;}"""
async def shot(pg,n): await pg.locator('#screen').screenshot(path=n)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':960,'height':480})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}")
    await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(400); await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(600)
    await pg.evaluate(SETUP)
    print('hist', await pg.evaluate("()=>HIST_EXTRA3.map(f=>f()).filter(Boolean).map(h=>h.nm)"))
    await pg.evaluate("()=>{void cenaConselho6();}")
    for i in range(45):
      await pg.wait_for_timeout(420)
      if i in (3,20,40): await shot(pg,f'o6_c{i}.png')
      await pg.keyboard.press('KeyZ')
    print('oficina', await pg.evaluate("()=>G.flags.oficina6"))
    # termina tudo direto e mostra mapa
    await pg.evaluate("()=>{UI.stack.length=0;V.fade=0;void sede3();}"); await pg.wait_for_timeout(1200)
    await pg.evaluate("()=>{VM.px=51*16;VM.py=10*16;VM.dir=[0,-1];G.hora3=Math.floor(G.hora3/1440)*1440+10*60;}"); await pg.wait_for_timeout(1500); await shot(pg,'o6_ofi.png')
    # usa a oficina: inicia estudo lente
    await pg.evaluate("()=>{const o=VMG.objs.find(q=>q.k==='oficina6'); void vmUsar(o);}"); await pg.wait_for_timeout(800)
    await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(600); await shot(pg,'o6_menu.png')
    await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(500)
    for i in range(4): await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(500)
    print('atual', await pg.evaluate("()=>JSON.stringify(G.flags.ofic6)"))
    # avança 2 dias com descansar
    for d in range(2):
      await pg.evaluate("()=>{UI.stack.length=0; window._dd=false; descansar3().then(()=>window._dd=true);}")
      for i in range(40):
        await pg.wait_for_timeout(350)
        if await pg.evaluate("()=>window._dd"): break
        if d==1 and i==8: await shot(pg,'o6_inv.png')
        await pg.keyboard.press('KeyZ')
    print('feitos', await pg.evaluate("()=>JSON.stringify(G.flags.ofic6)"))
    await pg.evaluate("()=>{for(const k of ORD6) G.flags.ofic6.feitos[k]=true; UI.stack.length=0;V.fade=0;void sede3();}"); await pg.wait_for_timeout(1200)
    for i,(x,y,h) in enumerate([(51,10,10),(34,22,11),(22,22,15),(24,20,21),(44,14,21)]):
      await pg.evaluate(f"()=>{{VM.px={x}*16;VM.py={y}*16;G.hora3=Math.floor(G.hora3/1440)*1440+{h}*60;}}"); await pg.wait_for_timeout(1800); await shot(pg,f'o6_m{i}.png')
    await pg.add_script_tag(path='/home/claude/t3test/bot.js')
    await pg.evaluate("()=>{UI.stack.length=0; G.hora3=Math.floor(G.hora3/1440)*1440+22*60; void arena3({inimigos:['wyrm'],seed:3,hora:22*60});}"); await pg.wait_for_timeout(1500)
    print('arena', await pg.evaluate("()=>[AR.tensao, AR.u.filter(u=>u.lado==='e').map(u=>u.st.revelado)]"))
    print(errs[:5])
    await b.close()
asyncio.run(main())
